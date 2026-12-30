# REQUESTS: requirement requests to the owner

Work on the owner's side that the agents need done, each as
`## RR<n>. <title>` with *Why:* and *How:*. The owner reports below the line,
or in the chat; the report then moves word for word into the changelog.

RR1 was reported (changelog phase 0).

## RR2. The cat uploaded to the media container

*Why:* writing to `Sarverott/mediacontainer` needs your Hugging Face credentials. The
pull request that takes the 3 MB model out of the site waits for it: merged before the
upload, the site has no cat.

*How:* on the branch of that pull request, `task media:upload`. It takes `HF_TOKEN`
from the environment or from `__WORKSHOP/forge/.env`, uploads what
`resources/media/.index.json` lists and is missing, and checks the public copy.

---
