# Knowledge Taxonomy

Use the narrowest category that will help a future project find and apply the record.

| Category | Location | Question it answers |
| --- | --- | --- |
| Project brief | `templates/project-brief.md`, then `projects/<name>/` | What are we building and what is constrained? |
| Principle | `principles/` | What reasoning can guide more than one project? |
| Playbook | `playbooks/` | What exact steps operate or recover it? |
| Incident | a project `incidents/` folder | What failed and how do we prevent a repeat? |
| Tool workflow | `skills/` or reusable records and methods in `tools/` | How should the capability be managed? |

Use project-local records for facts that are not yet general enough to share. Promote a project-local record into a reusable pattern only after it has been used or verified more than once.
