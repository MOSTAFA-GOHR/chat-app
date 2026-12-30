function Hero() {
  return (
    <section className="flex flex-1 items-center flex-col md:flex-row gap-8 p-6">
      <div className="w-1/2 flex justify-center items-center text-white text-5xl p-5">
        <h2 className="text-center">
          Welcome, Be connecting and Make easy{" "}
          <span className="text-green-500">conversations</span> With your
          Friends
        </h2>
      </div>
      <div className="w-full md:w-1/2 flex justify-center items-center">
        <img
          src="/hero.png"
          alt="I Message chat application preview"
          className="w-full max-w-2xl h-auto object-contain"
        />
      </div>
    </section>
  );
}

export default Hero;
