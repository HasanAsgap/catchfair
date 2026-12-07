export default function About() {
  return (
    <>
      <h1>How CatchFair works</h1>
      <p className="lede">
        A small market with a big problem: the fisher who catches the fish
        rarely sets the price. A middleman buys at dawn, resells at noon, and
        the fisher never learns what the fish was really worth. CatchFair
        makes the price public.
      </p>
      <h2>Three steps</h2>
      <ol>
        <li>
          <strong>Fisher posts the catch</strong> — species, kilos, price per
          kilo, landing site. It takes under a minute on a phone.
        </li>
        <li>
          <strong>Everyone sees the fair price</strong> — the price reference
          is the median of today&apos;s listings per species. No hidden
          numbers.
        </li>
        <li>
          <strong>Buyer reserves, pays cash on pickup</strong> — no payment
          inside the app, no fees, no account needed to browse.
        </li>
      </ol>
      <h2>Who it is for</h2>
      <p>
        Small-scale fishers and their buyers in Lekok, Pasuruan, East Java,
        Indonesia — starting with the KUB Nelayan &quot;Bintang Sejahtera&quot;
        fishing community. If it works there, the same board works for any
        landing site.
      </p>
      <h2>What it costs to run</h2>
      <p>
        Amplify Gen 3 is free on the Basic plan. This app uses no S3, no
        Bedrock and no other paid AWS service. The exact plan and price are
        confirmed on the Amplify pricing page before anyone promises a cost.
      </p>
      <h2>What is real and what is demo</h2>
      <p>
        The market, the problem and the community are real. The fishers and
        catches in this demo are fictional examples; real fishers replace
        them at launch. In Round 1, listings live in your browser; Round 2
        moves them to the Amplify PostgreSQL database with real sign-in.
      </p>
    </>
  );
}
