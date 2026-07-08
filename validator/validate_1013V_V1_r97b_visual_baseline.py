from __future__ import annotations

import argparse
import json
from pathlib import Path


STAGE = "1013V_VISUAL_SYSTEM_POLISH_LINE"
PHASE = "V1_R97B_VISUAL_BASELINE_AND_SHELL_TOKENS"


REQUIRED_FILES = [
    "README.md",
    "r97b_visual_baseline_decision.md",
    "r97b_four_layer_visual_rules.md",
    "r97b_design_tokens_v1.md",
    "r97b_teacher_facing_copy_rules.md",
    "r97b_component_weight_rules.md",
    "r97b_v1_polish_preview.html",
    "r97b_v1_polish_build_result.json",
    "screenshot_manifest.json",
    "visual_smoke_result.json",
    "screenshots/before_r97b.png",
    "screenshots/after_r97b_v1_polish.png",
    "tools/build_r97b_v1_polish_preview.cjs",
    "tools/capture_r97b_v1_visual_smoke.cjs",
]

FORBIDDEN_AFTER_TERMS = {
    "affected_fields",
    "downstream_dirty_fields",
    "preview_delta",
    "static only",
    "preview only",
    "preview_only",
    "formal_apply",
    "小教判断区",
    "产品态保留普通提示",
}

REQUIRED_SHELL_LAYERS = {
    "app_shell",
    "workspace_shell",
    "render_surface",
    "lesson_content_renderer",
    "right_rail",
    "bottom_xiaojiao",
}

REQUIRED_RENDER_SLOTS = {
    "app_topbar",
    "render_stage",
    "active_render_layer",
    "left_unit_tree",
    "lesson_body",
    "teaching_process",
    "right_rail",
    "bottom_xiaojiao",
}


def read_json(path: Path) -> dict:
    return json.loads(path.read_text(encoding="utf-8"))


def fail(errors: list[str], message: str) -> None:
    errors.append(message)


def validate(root: Path) -> dict:
    audit_dir = root / "outputs" / STAGE / PHASE
    errors: list[str] = []
    warnings: list[str] = []

    if not audit_dir.exists():
        fail(errors, f"missing V1 audit dir: {audit_dir}")
        return {"ok": False, "errors": errors, "warnings": warnings}

    for rel in REQUIRED_FILES:
        path = audit_dir / rel
        if not path.exists():
            fail(errors, f"missing required file: {rel}")
        elif path.is_file() and path.stat().st_size == 0:
            fail(errors, f"empty required file: {rel}")

    build_path = audit_dir / "r97b_v1_polish_build_result.json"
    if build_path.exists():
        build = read_json(build_path)
        if build.get("stage") != "1013V_V1_R97B_VISUAL_BASELINE_AND_SHELL_TOKENS":
            fail(errors, "build result stage mismatch")
        if build.get("source_modified") is not False:
            fail(errors, "source R97B must not be marked modified")
        if build.get("derived_preview_created") is not True:
            fail(errors, "derived preview was not created")
        if "1013R_R97B_TEACHER_SHELL_EXPERIENCE_POLISH" not in build.get("source", ""):
            fail(errors, "build source is not the controlled R97B shell path")
        if len(str(build.get("source_sha256", ""))) != 64 or len(str(build.get("target_sha256", ""))) != 64:
            fail(errors, "build result missing source/target SHA256")

    manifest_path = audit_dir / "screenshot_manifest.json"
    smoke_path = audit_dir / "visual_smoke_result.json"
    if manifest_path.exists():
        manifest = read_json(manifest_path)
        if manifest.get("stage") != STAGE or manifest.get("phase") != PHASE:
            fail(errors, "screenshot manifest stage/phase mismatch")
        if manifest.get("current_visual_baseline") != "R97B":
            fail(errors, "current_visual_baseline must be R97B")
        if manifest.get("source_r97b_modified") is not False:
            fail(errors, "source_r97b_modified must be false")
        if manifest.get("pass") is not True:
            fail(errors, "screenshot manifest did not pass")
        cases = {case.get("id"): case for case in manifest.get("cases", [])}
        for case_id in ("before_r97b", "after_r97b_v1_polish"):
            if case_id not in cases:
                fail(errors, f"missing screenshot case: {case_id}")
        after = cases.get("after_r97b_v1_polish") or {}
        before = cases.get("before_r97b") or {}
        for case_id, case in cases.items():
            if case.get("pass") is not True:
                fail(errors, f"screenshot case failed: {case_id}")
            if case.get("screenshot_bytes", 0) < 25000:
                fail(errors, f"screenshot too small: {case_id}")
            dom = case.get("dom_metrics") or {}
            if dom.get("current_shell") != "R97B":
                fail(errors, f"{case_id} current shell mismatch: {dom.get('current_shell')}")
            if dom.get("r220b_shell_binding") != "true":
                fail(errors, f"{case_id} missing R220B shell binding")
            if dom.get("has_ownership_map") is not True:
                fail(errors, f"{case_id} missing ownership map")
            if dom.get("has_resolve_shell_layer") is not True or dom.get("has_resolve_render_slot") is not True:
                fail(errors, f"{case_id} missing R220B resolver functions")
            shell_layers = dom.get("shell_layers") or {}
            render_slots = dom.get("render_slots") or {}
            for layer in REQUIRED_SHELL_LAYERS:
                if not (shell_layers.get(layer) or {}).get("found"):
                    fail(errors, f"{case_id} missing shell layer: {layer}")
            for slot in REQUIRED_RENDER_SLOTS:
                if not (render_slots.get(slot) or {}).get("found"):
                    fail(errors, f"{case_id} missing render slot: {slot}")

        after_dom = after.get("dom_metrics") or {}
        if after_dom.get("derived_v1_polish") is not True:
            fail(errors, "after screenshot is not marked as V1 derived polish")
        leaked = set(after_dom.get("forbidden_visible_terms") or [])
        if leaked:
            fail(errors, f"after screenshot leaked forbidden teacher-visible terms: {sorted(leaked)}")
        after_text = after_dom.get("body_text_sample", "")
        for term in FORBIDDEN_AFTER_TERMS:
            if term in after_text:
                fail(errors, f"after body text sample contains forbidden term: {term}")

        before_dom = before.get("dom_metrics") or {}
        if before_dom.get("derived_v1_polish") is True:
            fail(errors, "before screenshot should not be marked as V1 derived polish")

    if smoke_path.exists():
        smoke = read_json(smoke_path)
        if smoke.get("stage") != STAGE or smoke.get("phase") != PHASE:
            fail(errors, "visual smoke stage/phase mismatch")
        if smoke.get("visual_smoke_completed") is not True:
            fail(errors, "visual smoke did not complete")
        if smoke.get("case_count") != 2:
            fail(errors, f"expected 2 screenshot cases, got {smoke.get('case_count')}")
        if smoke.get("fail_count") != 0:
            fail(errors, f"expected fail_count 0, got {smoke.get('fail_count')}")

    result = {
        "stage": STAGE,
        "phase": PHASE,
        "ok": not errors,
        "errors": errors,
        "warnings": warnings,
        "audit_dir": str(audit_dir),
    }
    return result


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--root", default=".", help="repo root")
    args = parser.parse_args()
    root = Path(args.root).resolve()
    result = validate(root)
    out = root / "outputs" / STAGE / PHASE / "validator_result.json"
    out.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(result, ensure_ascii=False, indent=2))
    return 0 if result["ok"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
