function Heading() {
  return (
    <div className="z-1 grid gap-2 text-center relative">
      <div className="head-bg absolute w-30 left-5 -top-6 translate-x-2/4 -z-1 sm:translate-x-4/4">
        <img
          src="/images/pattern-circles.svg"
          alt="circles pattern"
          className="w-full"
        />
      </div>
      <h1 className="head text-xl font-bold text-slate-800 sm:text-3xl">
        Simple, traffic-based pricing
      </h1>

      <div className="sub-head text-slate-400 text-sm font-semibold sm:flex sm:gap-1 mx-auto">
        <p>Sign-up for our 30-day trial.</p>
        <p>No credit card required</p>
      </div>
    </div>
  );
}
export default Heading;
