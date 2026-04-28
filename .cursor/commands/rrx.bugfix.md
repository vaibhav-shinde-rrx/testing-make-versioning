---
description: Diagnose, fix, and track a bug found after implementation while keeping all spec artifacts in sync to avoid vibe coding drift.
handoffs:
  - label: Re-run Implementation
    agent: speckit.implement
    prompt: Re-implement the tasks affected by the bug fix
    send: true
  - label: Analyze For Consistency
    agent: speckit.analyze
    prompt: Run a project analysis for consistency after bug fix
    send: true
---

## User Input

```text
$ARGUMENTS
```

You **MUST** consider the user input before proceeding (if not empty).
The user input is the bug description, error message, or broken behavior. If empty, ask the user to describe the bug before proceeding.

## Pre-Execution Checks

**Check for extension hooks (before bugfix)**:
- Check if `.specify/extensions.yml` exists in the project root.
- If it exists, read it and look for entries under the `hooks.before_bugfix` key
- If the YAML cannot be parsed or is invalid, skip hook checking silently and continue normally
- Filter out hooks where `enabled` is explicitly `false`. Treat hooks without an `enabled` field as enabled by default.
- For each remaining hook, do **not** attempt to interpret or evaluate hook `condition` expressions:
  - If the hook has no `condition` field, or it is null/empty, treat the hook as executable
  - If the hook defines a non-empty `condition`, skip the hook and leave condition evaluation to the HookExecutor implementation
- For each executable hook, output the following based on its `optional` flag:
  - **Optional hook** (`optional: true`):
    ```
    ## Extension Hooks

    **Optional Pre-Hook**: {extension}
    Command: `/{command}`
    Description: {description}

    Prompt: {prompt}
    To execute: `/{command}`
    ```
  - **Mandatory hook** (`optional: false`):
    ```
    ## Extension Hooks

    **Automatic Pre-Hook**: {extension}
    Executing: `/{command}`
    EXECUTE_COMMAND: {command}

    Wait for the result of the hook command before proceeding to the Outline.
    ```
- If no hooks are registered or `.specify/extensions.yml` does not exist, skip silently

## Outline

1. **Setup**: Run `.specify/scripts/powershell/check-prerequisites.ps1 -Json -RequireTasks -IncludeTasks` from repo root and parse FEATURE_DIR and AVAILABLE_DOCS list. All paths must be absolute. For single quotes in args like "I'm Groot", use escape syntax: e.g 'I'\''m Groot' (or double-quote if possible: "I'm Groot").

2. **Load artifacts**: Read from FEATURE_DIR:
   - **REQUIRED**: `spec.md` — to understand intended behavior
   - **REQUIRED**: `tasks.md` — to find the related task(s) and track the fix
   - **REQUIRED**: `plan.md` — to understand architecture and locate affected files
   - **IF EXISTS**: `data-model.md` — if bug involves data shape or relationships
   - **IF EXISTS**: `contracts/` — if bug involves interface behavior

3. **Classify the bug** based on user input and artifact review. Determine which category applies:

   | Category | Description | Artifact Impact |
   |----------|-------------|-----------------|
   | **Runtime Error** | Exception, crash, unhandled error | tasks.md only |
   | **Logic Bug** | Feature works but produces wrong output | spec.md + tasks.md |
   | **Missing Behavior** | Functionality was never built | spec.md + tasks.md |
   | **Edge Case Gap** | Works normally but fails in specific conditions | spec.md + tasks.md |
   | **Spec Mismatch** | Code does not match what spec.md describes | tasks.md only |
   | **Data/Contract Bug** | Wrong data shape, API contract violation | data-model.md or contracts/ + tasks.md |

   Output the classification clearly:
   ```
   ## Bug Classification
   - Category: [Category Name]
   - Affected area: [file(s) likely involved]
   - Artifact impact: [which files need updating]
   - Related task(s): [T00X from tasks.md if identifiable]
   ```

4. **Locate root cause**: Based on classification and user description:
   - Identify the task(s) in `tasks.md` that should have covered this behavior
   - Check if the task was marked `[X]` (completed) — if so, it was implemented incorrectly
   - Check if the task was never created — if so, the spec or planning phase missed it
   - Read the relevant source files referenced in those tasks
   - Identify the exact lines or logic causing the bug

5. **Determine spec gap** (critical step to avoid vibe coding):

   - **If the broken behavior IS described in spec.md** → bug is an implementation error, no spec update needed
   - **If the broken behavior IS NOT in spec.md** → spec has a gap; update required before fixing

   For spec gaps, add the missing behavior to the appropriate section of `spec.md`:
   - Missing functional behavior → add to Functional Requirements
   - Missing edge case → add to Edge Cases / Error Handling section
   - Missing acceptance criterion → add to Success Criteria
   - Preserve all existing content; only append or clarify, never remove

   Save `spec.md` after any updates.

6. **Apply the fix**: Make the necessary code changes to resolve the bug:
   - Stay within the existing architecture defined in `plan.md`
   - Do not introduce new dependencies or architectural changes without updating `plan.md`
   - Fix only what is broken; avoid unrelated refactoring
   - Follow the same coding conventions visible in the existing codebase

7. **Update tasks.md** to track the bug fix (this is what separates spec-driven fixing from vibe coding):

   Add a new bug fix task entry in the appropriate phase using the standard format:

   ```text
   - [X] BXXX [BUG] Description of what was broken and what was fixed in path/to/file.ext
   ```

   **Format rules for bug fix tasks**:
   - Checkbox: `[X]` — already completed since fix is applied in same step
   - Task ID: Sequential `BXX` prefix (B001, B002...) to distinguish from original `TXX` tasks
   - Label: Always include `[BUG]` tag
   - Description: Must state both what was broken AND what was changed
   - File path: Include the file that was modified

   **Where to insert**: Add bug fix tasks in a new section at the bottom of `tasks.md`:

   ```markdown
   ## Bug Fixes

   > Tasks added post-implementation to track fixes and maintain artifact integrity.

   - [X] B001 [BUG] Fixed CSV export not generating file when dataset is empty in src/services/export.py
   ```

   Save `tasks.md` after updating.

8. **Update plan.md** (only if bug fix required architectural or dependency changes):
   - If a new library was added → update tech stack section
   - If a new file or module was introduced → update project structure section
   - If a new data flow was added → update architecture description
   - Skip this step entirely if fix was contained within existing files and patterns

9. **Validate the fix**:
   - Run the application or relevant test suite if available
   - Confirm the reported bug no longer reproduces
   - Check that existing functionality is not broken by the fix
   - If tests exist for the affected area, confirm they pass

10. **Report completion** with a structured summary:

    ```markdown
    ## Bug Fix Summary

    **Bug**: [One-line description of the issue]
    **Category**: [Classification from Step 3]
    **Root Cause**: [What caused it]
    **Fix Applied**: [What was changed and where]

    ### Artifacts Updated
    | Artifact | Updated | Change Summary |
    |----------|---------|----------------|
    | spec.md  | Yes/No  | [What was added, or "No gap found"] |
    | tasks.md | Yes     | [Bug task ID and description] |
    | plan.md  | Yes/No  | [What was updated, or "No structural change"] |

    ### Validation
    - [ ] Bug no longer reproduces
    - [ ] Existing functionality unaffected
    - [ ] Tests pass (if applicable)

    **Next step**: Commit the fix and continue, or run `/speckit.analyze` to verify 
    overall artifact consistency.
    ```

11. **Check for extension hooks**: After completion, check if `.specify/extensions.yml` exists in the project root.
    - If it exists, read it and look for entries under the `hooks.after_bugfix` key
    - If the YAML cannot be parsed or is invalid, skip hook checking silently and continue normally
    - Filter out hooks where `enabled` is explicitly `false`. Treat hooks without an `enabled` field as enabled by default.
    - For each remaining hook, do **not** attempt to interpret or evaluate hook `condition` expressions:
      - If the hook has no `condition` field, or it is null/empty, treat the hook as executable
      - If the hook defines a non-empty `condition`, skip the hook and leave condition evaluation to the HookExecutor implementation
    - For each executable hook, output the following based on its `optional` flag:
      - **Optional hook** (`optional: true`):
        ```
        ## Extension Hooks

        **Optional Hook**: {extension}
        Command: `/{command}`
        Description: {description}

        Prompt: {prompt}
        To execute: `/{command}`
        ```
      - **Mandatory hook** (`optional: false`):
        ```
        ## Extension Hooks

        **Automatic Hook**: {extension}
        Executing: `/{command}`
        EXECUTE_COMMAND: {command}
        ```
    - If no hooks are registered or `.specify/extensions.yml` does not exist, skip silently

## Key Rules

- **NEVER fix code without updating tasks.md** — this is what prevents vibe coding drift
- **NEVER run `/speckit.specify`** to handle a bug — that creates a new branch and treats it as a new feature
- **Stay on the current branch** — all bug fixes belong to the feature branch they were found in
- **Spec first, code second** — if the behavior was never specced, update spec.md before touching code
- **Minimal blast radius** — fix only what is broken; resist the urge to refactor unrelated code
- **Use absolute paths** when reading or writing any file
- If the bug cannot be reproduced or root cause cannot be determined, report findings and ask the user for more information before proceeding
