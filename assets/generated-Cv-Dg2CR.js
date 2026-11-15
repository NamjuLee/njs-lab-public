const n={"01/graph.json":`{
  "nodes": [
    {
      "id": "input",
      "data": {
        "label": "입력",
        "x": 90,
        "y": 180,
        "pinned": false
      }
    },
    {
      "id": "dataA",
      "data": {
        "label": "데이터 A",
        "x": 310,
        "y": 90,
        "pinned": false
      }
    },
    {
      "id": "dataB",
      "data": {
        "label": "데이터 B",
        "x": 310,
        "y": 270,
        "pinned": false
      }
    },
    {
      "id": "filter",
      "data": {
        "label": "필터",
        "x": 530,
        "y": 180,
        "pinned": false
      }
    },
    {
      "id": "output",
      "data": {
        "label": "출력",
        "x": 750,
        "y": 180,
        "pinned": false
      }
    }
  ],
  "edges": [
    {
      "id": "input->dataA",
      "from": "input",
      "to": "dataA"
    },
    {
      "id": "input->dataB",
      "from": "input",
      "to": "dataB"
    },
    {
      "id": "dataA->filter",
      "from": "dataA",
      "to": "filter"
    },
    {
      "id": "dataB->filter",
      "from": "dataB",
      "to": "filter"
    },
    {
      "id": "filter->output",
      "from": "filter",
      "to": "output"
    }
  ],
  "mode": "example",
  "selection": {
    "kind": "node",
    "id": "input"
  }
}
`,"02/answer.md":'Calculate the arithmetic expression. Respect parentheses and operator precedence: unary minus, then * and /, then + and -. Operators of equal precedence are left-associative. Compute exactly and round only the final answer to at most 6 decimal places (ties away from zero). Return only JSON with exactly one numeric key: result. Example: {"result":2.5}. Do not include markdown or an explanation.',"03/answer.md":`---
id: answer
type: llm
---
# Role
You are an arithmetic assistant.

# Task
Calculate {{input.expression}}.
Respect parentheses and operator precedence. Multiplication and division have equal precedence and run left to right.
Compute exactly. Round only the final result to six decimal places, ties away from zero.

# Response
Return only JSON with one numeric field: result.
Example: {"result":2.5}
`,"03/feedback.md":`---
id: feedback
type: feedback
maxFailures: 5
---
# Recalculate
Attempt {{feedback.attempt}} was rejected by an independent validator.
Previous answer (rejected, not an example to copy): {{feedback.previousAnswer}}
Validation error: {{feedback.error}}

Compute from scratch using this grouping: {{input.grouped}}
Follow this symbolic plan:
{{input.plan}}

Return only JSON with one numeric field: result.
`,"03/input.md":`---
id: input
type: input
maxOperands: 32
maxAbs: 1000
---
# Expression
Edit the expression inside this block. Korean numerals are supported.

\`\`\`expression
5 + 십 × 2 - 6 ÷ 삼 / 2
\`\`\`
`,"03/output.md":`---
id: output
type: output
---
# Result
{{input.expression}} {{result.operator}} {{result.number}}

Korean: {{result.korean}}
{{result.rounding}}
`,"03/validation.md":`---
id: validation
type: validation
rule: arithmetic
integerOnly: false
min: -9999
max: 9999
---
# Validation
The arithmetic handler checks valid JSON, one finite numeric result, and an independent exact calculation.
The settings above also constrain the accepted result. This explanatory body does not create new validation rules.
`,"04/project.json":`{
  "version": 1,
  "graph": {
    "nodes": [
      {
        "id": "data",
        "data": {
          "label": "Sample coordinates",
          "x": 100,
          "y": 175,
          "pinned": false
        }
      },
      {
        "id": "filter",
        "data": {
          "label": "Numeric filter",
          "x": 310,
          "y": 245,
          "pinned": false
        }
      },
      {
        "id": "clusters",
        "data": {
          "label": "Spatial K-Means",
          "x": 520,
          "y": 175,
          "pinned": false
        }
      },
      {
        "id": "map",
        "data": {
          "label": "Point map",
          "x": 730,
          "y": 245,
          "pinned": false
        }
      }
    ],
    "edges": [
      {
        "id": "link-0",
        "from": "data",
        "to": "filter"
      },
      {
        "id": "link-1",
        "from": "filter",
        "to": "clusters"
      },
      {
        "id": "link-2",
        "from": "clusters",
        "to": "map"
      }
    ],
    "mode": "example",
    "selection": {
      "kind": "node",
      "id": "data"
    }
  },
  "domain": {
    "nodes": {
      "data": {
        "id": "data",
        "type": "sample-points",
        "document": "# Sample coordinates\\n\\nSynthetic points around Seoul. These are generated teaching data, not real places or observations. score is a synthetic value from 0 to 100.\\n\\n\`\`\`json\\n{\\n  \\"count\\": 36\\n}\\n\`\`\`\\n"
      },
      "filter": {
        "id": "filter",
        "type": "numeric-filter",
        "document": "# Numeric filter\\n\\nKeep rows whose numeric field is greater than or equal to the threshold. Source rows are preserved.\\n\\n\`\`\`json\\n{\\n  \\"field\\": \\"score\\",\\n  \\"minimum\\": 40\\n}\\n\`\`\`\\n"
      },
      "clusters": {
        "id": "clusters",
        "type": "spatial-kmeans",
        "document": "# Spatial K-Means\\n\\nUnsupervised K-Means on local metre coordinates. Use a local study area (span ≤ 1 degree, latitude within ±80°). Produces cluster labels and a model summary. No LLM call.\\n\\n\`\`\`json\\n{\\n  \\"longitude\\": \\"longitude\\",\\n  \\"latitude\\": \\"latitude\\",\\n  \\"k\\": 3,\\n  \\"iterations\\": 50\\n}\\n\`\`\`\\n"
      },
      "map": {
        "id": "map",
        "type": "point-map",
        "document": "# Point map\\n\\nConvert table rows to WGS84 Point GeoJSON. The built-in coordinate map needs no token or external tiles. GeoJSON can be used by a Mapbox adapter.\\n\\n\`\`\`json\\n{\\n  \\"longitude\\": \\"longitude\\",\\n  \\"latitude\\": \\"latitude\\"\\n}\\n\`\`\`\\n"
      }
    },
    "bindings": {
      "link-0": {
        "input": "table",
        "output": "table"
      },
      "link-1": {
        "input": "table",
        "output": "table"
      },
      "link-2": {
        "input": "table",
        "output": "table"
      }
    },
    "drafts": {}
  }
}
`,"05/agent.md":`# Spatial analysis agent
Choose a score threshold (minimum: 0–100) and a cluster count (k: 2–4).
Use numeric-filter and spatial-kmeans to create useful groups of high-scoring points.
The structured minimumPerCluster constraint is authoritative. Do not change it.
When validation fails, review the previous settings and actual cluster counts.
Lower the threshold to retain more points or reduce k within 2–4, then try again.
Return JSON: {"minimum": number, "k": integer, "reason": "brief decision summary"}.
Do not invent tool results or claim that validation passed.`,"05/feedback-exercise.md":`

# Feedback learning exercise
On the FIRST attempt, choose minimum=98 and k=4 to test a deliberately strict filter. When feedback arrives, choose a lower threshold and an appropriate k using the actual validation error. Never repeat the first settings after failure.`,"05/goal.md":"Select high-scoring locations and group them into 2–4 areas. Each area must contain at least 3 points. Show the result on a map.","06/brief.md":`# Brief agent
Interpret the user's spatial analysis goal.
Write a concise objective and 1–5 success criteria for the planning and review agents.
The structured minimumPerCluster constraint is authoritative; do not weaken it.
Do not choose numeric tool parameters or invent results.
Return JSON: {"objective":"...","successCriteria":["..."]}.`,"06/feedback-exercise.md":`

# Feedback exercise
For the FIRST planning attempt only, choose minimum=98 and k=4. After feedback, lower the threshold and revise k using the actual error. Do not repeat the first settings.`,"06/goal.md":"Select high-scoring locations and group them into 2–4 areas. Each area needs at least 3 points. Explain the result and show it on a map.","06/planner.md":`# Planning agent
Read the brief agent's objective and criteria.
Choose a score threshold minimum (0–100) and integer cluster count k (2–4).
The numeric-filter and spatial-kmeans tools run in that order.
Respect the structured minimumPerCluster constraint.
When feedback arrives from the check or review agent, revise your settings using the previous plan and actual counts.
Lower the threshold or reduce k when too few points remain.
Return JSON: {"minimum":number,"k":integer,"reason":"brief decision summary"}.`,"06/reviewer.md":`# Review agent
Independently review the brief, the planner's settings and the computed validation summary.
The code has already checked minimum group sizes; you cannot override that check.
Approve if the plan reasonably serves the stated goal and criteria. If not, give a concrete revision request.
Base your summary only on supplied data. Do not invent tool results or additional requirements.
Return JSON: {"approved":boolean,"summary":"brief review","revision":"empty when approved; specific correction when rejected"}.`};export{n as p};
