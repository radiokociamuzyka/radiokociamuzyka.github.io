# media

The files themselves live in the public bucket
<https://huggingface.co/buckets/Sarverott/mediacontainer>; `.index.json` says
which of them this site uses, with size and SHA-256. Pages ask
`src/lib/media.ts` for an address by its label.

| Command | What it does |
| --- | --- |
| `task media:verify` | the public copies against the index, needs no login |
| `task media:upload` | uploads what the bucket lacks, then verifies; needs a Hugging Face login or `HF_TOKEN`. Never replaces a file that is there with other content |

A new file: put it in this directory (it stays out of git), add it to the
index, `task media:upload`.
