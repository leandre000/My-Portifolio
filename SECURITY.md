# Reporting security issues

Email iamshemaleandre@gmail.com privately with the affected route, observed behavior and date. Remove personal information, approval links and credentials. Please avoid public reports containing sensitive information.

## Maintainer checklist

- Use GitHub Settings → Security and analysis or Advanced Security. Enable the dependency graph, Dependabot alerts and security updates, secret scanning and push protection where available.
- Under Settings → Rules → Rulesets, create an active branch ruleset for the default branch. Block force pushes and deletion. Require pull requests and the verify and secrets checks once they have run. Only require an approving reviewer when another maintainer is available.
- Rotate exposed credentials from a trusted device. Removing a commit cannot revoke credentials. The former CV is still in historical commits. Coordinate any history cleanup separately with collaborators.
- Renew public/.well-known/security.txt before 1 December 2027. Keep CV links out of logs and issue reports. Test expiry and download limits after storage changes.
- Run npm audit and npm ls postcss after framework changes. The npm override keeps the resolved PostCSS above the advisory ranges. Revisit it when upgrading Next.js.
