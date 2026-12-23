<img src="img/logo-192.png" alt="ClaimBack logo" width="96">

# ClaimBack

**A free web app that helps people in India appeal rejected or reduced health insurance claims, in English, Hindi and Bengali.**

### [Open ClaimBack →](https://claimback-ten-lovat.vercel.app)

No account needed. Works on phones and computers.

## Why it exists

A rejection letter often arrives when a family is already tired from a hospital stay. The wording can be hard to follow, and many people do not know they can ask for a review. ClaimBack explains the decision in plain words and helps you write a proper reply.

## How it works

1. **Start with your letter.** Upload a photo or PDF and let AI fill in the form, or type the details yourself.
2. **Check the details.** You review every field before the letter is written.
3. **Get your appeal letter.** Edit it, then download it as a PDF, print it, copy it or share it on WhatsApp.
4. **Send it yourself.** ClaimBack shows you where and how to send it. It never sends anything to your insurer for you.
5. **Track the dates.** See when a reply is due and what you can do if the answer is still no.

## What it can do

- **Explain common reasons for rejection:** missing documents, waiting periods, room rent limits and partial payments. You can also write an appeal when the reason is unclear.
- **Quote your own policy.** Add your policy document and ClaimBack looks for clauses that may support your appeal. You choose which ones go in the letter.
- **Find the right contact.** It lists grievance emails for 32 insurers and the Insurance Ombudsman office for your state.
- **Keep track of several appeals,** with deadlines you can add to your calendar.
- **Write an Insurance Ombudsman complaint** if the insurer says no or does not reply within a month.
- **Explain the basics** in short [guides](https://claimback-ten-lovat.vercel.app/guides/) on rejected claims, cashless and reimbursement claims, and moving your policy to another insurer.
- **Open offline.** You can install it like an app. Reading documents with AI needs the internet.

## Your privacy

- Your saved cases and letters stay in your own browser. There is no login and no database of claims.
- AI reading is optional. If you use it, your files are sent to Google Gemini to be read, and Google handles them under its own terms. ClaimBack does not store them.
- If you answer the feedback question or write through the Contact page, ClaimBack does not ask for your name. Feedback is added to a count with the type of rejection and page language. Contact messages are deleted after 60 days.
- Page visits are counted with Vercel Web Analytics, which does not use cookies.

The Privacy section on the site has the full details.

## Please note

ClaimBack gives general guidance, not legal advice. It is not an insurer, an agent, a law firm or a government service, and it cannot promise that a claim will be paid. AI can make mistakes, so check every detail before you send your letter. Contact details and rules can change too.

## For developers

The site is plain HTML, CSS and JavaScript with no framework and no build step. It is hosted on Vercel.

| Part | What it does |
| --- | --- |
| `index.html`, `main.js`, `workflow.js`, `content.js` | The main app, its screens and its text in three languages |
| `store.js`, `tracker.js`, `followup.js` | Saved cases, deadlines and reminders |
| `share.js` | Builds the PDF in the browser, including Hindi and Bengali text |
| `contacts.js`, `ombudsman.js` | Insurer and Ombudsman contacts, and the Ombudsman complaint |
| `ai.js`, `api/read.js` | Document upload, and the function that reads files with Google Gemini |
| `api/contact.js`, `api/feedback.js` | Contact messages and feedback counts, kept in private Vercel Blob storage |
| `sw.js`, `install.js` | Offline use and installing as an app |
| `tools/build-guides.mjs` | Generates the guide, About and Contact pages |

To run it on your computer, install [Node.js](https://nodejs.org), then:

```bash
git clone https://github.com/Gaurav-711/claimback.git
cd claimback
npm install
npx vercel dev
```

`vercel dev` asks you to sign in to Vercel and link a project the first time. Everything except document reading, contact messages and feedback works without any keys. For document reading, put your own `GEMINI_API_KEY` in a `.env.local` file. Never commit that file.

## Feedback

Found a mistake, a wrong translation or something broken? Use the [Contact page](https://claimback-ten-lovat.vercel.app/contact/) or [open an issue](https://github.com/Gaurav-711/claimback/issues). Issues are public, so please leave out names, claim numbers and medical details.
