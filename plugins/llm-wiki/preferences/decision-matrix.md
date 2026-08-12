# Preference Decision Matrix

Status: active

Score each viable option from 1 (poor) to 5 (strong) against the target project's actual constraints. Adjust weights before scoring, not after seeing the result.

| Criterion | Default weight | Question |
| --- | ---: | --- |
| Outcome fit | 5 | Does it improve the named user or operational outcome? |
| Simplicity | 4 | Does it reduce moving parts and hidden ownership? |
| Reversibility | 4 | Can the project change course without destructive migration? |
| Consistency | 4 | Does it preserve one owner for important invariants? |
| Operability | 4 | Can another operator deploy, observe, recover, and remove it? |
| Security boundary | 5 | Is data and write authority narrowly scoped? |
| Evidence | 3 | Is the choice supported by current docs, measurements, or prior projects? |

Report the weighted result, decisive evidence, uncertainty, and revisit trigger. A matrix informs judgment; it does not replace explicit project constraints or safety requirements.
