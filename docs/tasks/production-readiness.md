# Production readiness for the course prototype

Assess the integrated working tree before publishing the static demonstration. Use the course checklist and synthetic data. Keep deployment as a separate task.

Acceptance requires a version-bound offline HTML report, an executed build and browser journeys, inspection of published files and privacy boundaries, and a fresh assessment after repairs. Record release blockers and any decisions that require the publisher. Inspect the final report at desktop and mobile widths.

## Release and recovery procedure

1. Keep the exact tested `dist` and the previous working release in separate directories. The HTML report identifies the assessed working tree, including uncommitted files. Build with Node 24, the locked npm dependencies and `./scripts/verify`. Publish the contents of the tested directory at the root of the chosen origin. Keep the audit HTML and instructor materials outside the published directory.
2. Before inviting participants, open the root in a fresh browser profile. Follow the employer's previous campaign, choose a channel, prepare a synthetic draft and open the offer editor. On the candidate side, apply to a synthetic job, then verify the decision and reload. Check a hash deep link and the network panel for missing files. Record the release identifier, route, failed action and HTTP status. Exclude entered text, CVs and scenario exports from diagnostic messages.
3. If the landing, editor, application submission or assets fail, pause invitations. Switch the entire static directory back to the previously tested release on the same origin, reload in a fresh tab and repeat the applicable smoke checks. A previous release can lack the new employer landing. Check the candidate route and an existing version-1 profile before resuming the exercise.
4. Keep browser data during rollback. To recover a participant's scenario, export it in Settings and import the file into a separate test browser profile before replacing any local data. The standalone employer draft uses a separate storage key and offers a text download for manual reconstruction. Clearing site storage removes both.
5. At hosting selection, the publisher confirms who can restore releases, the reporting channel, access to request/error logs and the transfer allowance. Rehearse the provider-specific switch before inviting participants. Report only a non-sensitive error category, time and browser version when investigating.

Reviewed FEATURES.md. The current employer entry point and local draft handoff already describe the behavior exercised by the updated tests.
