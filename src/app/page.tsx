import React from "react";

const Page = () => {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center p-8">

      {/* Header */}
      <header className="text-center mb-8">
        <h1 className="text-5xl font-bold text-yellow-400">
          Cristiano Ronaldo
        </h1>
        <p className="text-gray-300 mt-2">
          A Tribute to a Football Legend
        </p>
      </header>

      {/* Hero Image */}
      <img
        src="/CR.png"
        alt="Cristiano Ronaldo"
        className="w-72 rounded-lg mb-8"
      />

      {/* About */}
      <section className="max-w-3xl bg-gray-900 p-6 rounded-lg mb-6">
        <h2 className="text-2xl font-semibold text-yellow-400 mb-3">
          About
        </h2>
        <p>
          Cristiano Ronaldo is one of the greatest footballers in history.
          Through hard work, discipline, dedication, and determination, he has
          inspired millions of people around the world. His passion for the
          game and his commitment to excellence have made him a true legend.
        </p>
      </section>

      {/* Achievements */}
      <section className="max-w-3xl bg-gray-900 p-6 rounded-lg mb-6 w-full">
        <h2 className="text-2xl font-semibold text-yellow-400 mb-3">
          Achievements
        </h2>

        <ul className="list-disc list-inside space-y-2">
          <li>5 Ballon d'Or Awards</li>
          <li>UEFA Champions League Winner</li>
          <li>Portugal's All-Time Top Scorer</li>
          <li>One of Football's Greatest Goal Scorers</li>
          <li>Inspiration to Millions Worldwide</li>
        </ul>
      </section>

      {/* Tribute */}
      <section className="max-w-3xl bg-gray-900 p-6 rounded-lg mb-8">
        <h2 className="text-2xl font-semibold text-yellow-400 mb-3">
          Tribute
        </h2>

        <p>
          Although Cristiano Ronaldo never won the FIFA World Cup, his legacy
          is far greater than any single trophy. His discipline, consistency,
          determination, and relentless pursuit of greatness continue to inspire
          future generations. He will forever be remembered as one of the
          greatest footballers of all time.
        </p>
      </section>

      {/* Footer */}
      <footer className="text-gray-400">
        Made with ❤️ using Next.js and Tailwind CSS
      </footer>

    </main>
  );
};

export default Page;