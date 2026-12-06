import { useState } from "react";

function Card() {
  const discount = 0.25;

  const pricingOptions = [
    { views: "10K", amount: 8 },
    { views: "50K", amount: 12 },
    { views: "100K", amount: 16 },
    { views: "500K", amount: 24 },
    { views: "1M", amount: 36 },
  ];

  const dicountpricingOptions = [
    { views: "10K", amount: 8 * discount },
    { views: "50K", amount: 12 * discount },
    { views: "100K", amount: 16 * discount },
    { views: "500K", amount: 24 * discount },
    { views: "1M", amount: 36 * discount },
  ];

  const [billOption, setBillOption] = useState(false);

  const [sliderValue, setSliderValue] = useState(2);
  const currentPricing =
    billOption === false
      ? pricingOptions[sliderValue]
      : dicountpricingOptions[sliderValue];
  const progress = (sliderValue / 4) * 100;
  return (
    <div className="card z-1 text-center bg-white rounded-md w-full max-w-140">
      <div className="card-content text-slate-400 py-6 grid gap-6 sm:grid-cols-2 sm:gap-10">
        <p className="pageviews uppercase font-semibold text-l tracking-wider sm:col-span-1 sm:self-center">
          {currentPricing.views} pageviews
        </p>
        <div className="slider-container w-full px-6 sm:row-start-2 sm:col-span-full ">
          <input
            type="range"
            id="traffic-slider"
            min="0"
            max="4"
            step="1"
            value={sliderValue}
            onChange={(e) => setSliderValue(Number(e.target.value))}
            aria-label="select monthly pageviews"
            className="w-full appearance-none outline-none rounded-2xl h-2  cursor-pointer"
            style={{
              background: `linear-gradient(
              to right,
              #10d5c2 0%,
              #10d5c2 ${progress}%,
              #eef0fa ${progress}%,
              #eef0fa 100%
              )`,
            }}
          />
        </div>
        <div className="pricing">
          <p className="text-3xl flex justify-center items-center gap-1.5 font-bold text-slate-800 sm:col-span-2 sm:self-center">
            ${currentPricing.amount.toFixed(2)}
            <span className="text-sm font-normal text-slate-400"> / month</span>
          </p>
        </div>
        <div
          className="toggle-area flex gap-2 place-items-center justify-center text-xs font-semibold sm:row-start-3 
        sm:col-span-full sm:gap-4"
        >
          <p>Monthly billing</p>
          <div className="toggle">
            <label
              htmlFor="bill-selector"
              className="switch relative w-10 h-5 block"
            >
              <input
                type="checkbox"
                id="bill-selector"
                className="peer sr-only"
                checked={billOption}
                onChange={() => setBillOption(!billOption)}
              />
              <span
                className="slider absolute inset-0 cursor-pointer rounded-2xl 
              bg-slate-300 transition-colors peer-checked:bg-slate-400 before:content-[''] before:absolute before:w-4 before:h-4 
              before:bg-white before:rounded-2xl before:left-0.5 before:bottom-0.5 before:transition-transform 
              peer-checked:before:translate-x-5"
              ></span>
            </label>
          </div>
          <p className="flex gap-2 items-center">
            Yearly Billing
            <span className="discount py-1 px-1.5 font-bold rounded-full text-orange-400 bg-orange-100">
              -25%{" "}
              <span className="hidden font-bold sm:inline-block">discount</span>
            </span>
          </p>
        </div>
        <hr className="text-slate-200 sm:row-start-4 sm:col-span-full" />
        <ul className="benefits grid gap-2 place-items-center sm:self-center sm:place-items-start sm:ml-13">
          <li className="flex items-center gap-3">
            <img src="./images/icon-check.svg" alt="green check icon" />
            <p>Unlimited websites</p>
          </li>
          <li className="flex items-center gap-3">
            <img src="./images/icon-check.svg" alt="green check icon" />{" "}
            <p>100% data ownership</p>
          </li>
          <li className="flex items-center gap-3">
            <img src="./images/icon-check.svg" alt="green check icon" /> Email
            reports
          </li>
        </ul>

        <div className="cta mb-6 sm:mb-0 sm:self-center">
          <button
            className="bg-slate-800 mx-auto py-2 px-4 rounded-full cursor-pointer text-sm font-bold text-gray-300 
          transition-colors ease-in hover:bg-slate-700 sm:px-10 sm:py-3"
          >
            Start my trial
          </button>
        </div>
      </div>
    </div>
  );
}

export default Card;
