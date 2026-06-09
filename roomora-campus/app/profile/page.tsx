"use client";

import { useState } from "react";

const steps = [
  "Basics",
  "Lifestyle",
  "Budget & timing",
  "Bio",
];

const roomTypes = ["2 Bed", "3 Bed", "4 Bed", "5 Bed"];
const hostelOptions = ["MH1", "MH2", "MH3", "MH4", "MH5", "MH6", "LH1", "LH2", "LH3"];

export default function ProgressiveProfileForm() {
  const [step, setStep] = useState(1);
  const [housingType, setHousingType] = useState("PG");
  const [submitted, setSubmitted] = useState(false);
  const [formdata , setformdata] = useState({
    name : "",
    batch: "",
    course:"",
    Sleep_schedule:"",
    Cleanliness:"",
    Diet:"",
    Housing_type:"",
    Minimum_budget:"",
    Room_type:"",
    Room_preference:"",
    Preferred_location:"",
    Interests:"",
    Short_bio:"",
    hobbies:""

  });

  const progress = (step / 4) * 100;

  function nextStep() {
    if (step < 4) setStep(step + 1);
  }

  function previousStep() {
    if (step > 1) setStep(step - 1);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (step < 4) {
      nextStep();
      return;
    }

    setSubmitted(true);
  }

  return (
    <main className="min-h-screen bg-[#fbf8ff] px-5 py-10 text-[#201629]">
      <section className="mx-auto w-full max-w-4xl">
        <div className="mb-8">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#7c3aed]">
            Student housing profile
          </p>

          <h1 className="text-4xl font-extrabold tracking-normal text-[#3c166b] sm:text-5xl">
            Build your profile
          </h1>

          <p className="mt-4 text-lg text-[#695d74]">
            Step {step} of 4 — {steps[step - 1]}
          </p>

          <div className="mt-6 h-2 overflow-hidden rounded-full bg-[#eadcff]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#6d2ed4] to-[#12a3a8] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-lg border border-[#e7dcf7] bg-white p-6 shadow-[0_24px_70px_rgba(60,22,107,0.14)] sm:p-8"
        >
          {step === 1 && (
            <div className="space-y-5">
              <Field
  label="Name"
  name="name"
  type="text"
  placeholder="Enter your full name"
  autoComplete="name"
  value={formdata.name}
  onChange={(e) =>
    setformdata({
      ...formdata,
      name: e.target.value,
    })
  }
/>

              <Field
                label="Year Of study"
                name="Batch"
                type="text"
                placeholder="Year of Study (eg:1,2,3,4)"
                autoComplete="organization"
                value={formdata.batch}
  onChange={(e) =>
    setformdata({
      ...formdata,
      batch: e.target.value,
    })}
              />

              <Field
                label="Course"
                name="Course"
                type="text"
                placeholder="Coursename (eg.B.tech-CSE , Mtech)"
                autoComplete="email"
                value={formdata.course}
                onChange={(e)=>setformdata({...formdata,course: e.target.value,})}
              />
            </div>
          )}

          {step === 2 && (
            <div className="space-y-8">
              <OptionGroup
                title="Sleep schedule"
                name="sleepSchedule"
                options={["Early Bird", "Balanced", "Night Owl"]}
              />

              <OptionGroup
                title="Cleanliness"
                name="cleanliness"
                options={["Very Tidy", "Normal Cleanliness"]}
              />

              <OptionGroup
                title="Diet"
                name="diet"
                options={["Veg", "Nonveg"]}
              />
            </div>
          )}

          {step === 3 && (
            <div className="space-y-8">
              <OptionGroup
                title="Housing type"
                name="housingType"
                options={["PG", "MH/LH"]}
                selected={housingType}
                onChange={setHousingType}
              />

              {housingType === "PG" && (
                <div className="space-y-6">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      label="Minimum budget"
                      name="minBudget"
                      type="number"
                      placeholder="₹ 8000"
                    />

                    <Field
                      label="Maximum budget"
                      name="maxBudget"
                      type="number"
                      placeholder="₹ 15000"
                    />
                  </div>

                  <OptionGroup
                    title="Room type"
                    name="pgRoomType"
                    options={roomTypes}
                  />

                  <OptionGroup
                    title="Room preference"
                    name="pgAc"
                    options={["AC", "Non-AC"]}
                  />

                  <Field
                    label="Preferred location"
                    name="location"
                    type="text"
                    placeholder="Near campus, metro, market, etc."
                  />
                </div>
              )}

              {housingType === "MH/LH" && (
                <div className="space-y-6">
                  <OptionGroup
                    title="Room type"
                    name="hostelRoomType"
                    options={roomTypes}
                    
                  />

                  <OptionGroup
                    title="Room preference"
                    name="hostelAc"
                    options={["AC", "Non-AC"]}
                  />

                  <CheckboxGroup
                    title="Preferred MH/LH options"
                    name="hostelOptions"
                    options={hostelOptions}
                  />
                </div>
              )}
            </div>
          )}

          {step === 4 && (
            <div className="space-y-5">
              <div>
                <label
                  htmlFor="bio"
                  className="mb-2 block text-sm font-bold text-[#3c166b]"
                >
                  Short bio
                </label>

                <textarea
                  id="bio"
                  name="bio"
                  rows={5}
                  placeholder="Write a little about yourself..."
                  className="w-full resize-none rounded-lg border border-[#e7dcf7] bg-white px-4 py-3 text-[#201629] outline-none transition placeholder:text-[#9a8ba9] focus:border-[#12a3a8] focus:bg-[#fcffff] focus:shadow-[0_0_0_4px_rgba(18,163,168,0.14)]"
                  required
                />
              </div>

              <Field
                label="Interests"
                name="interests"
                type="text"
                placeholder="Music, coding, fitness, football..."
              />

              <Field
                label="Hobbies and other details"
                name="hobbies"
                type="text"
                placeholder="Anything that helps find a better roommate match"
              />
            </div>
          )}

          <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={previousStep}
              disabled={step === 1}
              className="min-h-[52px] rounded-lg border border-[#e7dcf7] px-7 font-bold text-[#695d74] transition hover:bg-[#fbf8ff] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Back
            </button>

            <button
              type="submit"
              className="min-h-[52px] rounded-lg bg-gradient-to-br from-[#6d2ed4] to-[#7c3aed] px-8 font-extrabold text-white shadow-[0_14px_28px_rgba(109,46,212,0.24)] transition hover:-translate-y-px hover:shadow-[0_18px_34px_rgba(109,46,212,0.28)]"
            >
              {step === 4 ? "Finish profile" : "Continue →"}
            </button>
          </div>

          {submitted && (
            <p className="mt-6 rounded-lg border border-[#12a3a8]/25 bg-[#effcfc] px-4 py-3 font-bold text-[#11666a]">
              Profile completed! Your roommate preferences are ready.
            </p>
          )}
        </form>
      </section>
    </main>
  );
}

function Field({
  label,
  name,
  type,
  placeholder,
  autoComplete,
  value,
  onChange,
}: {
  label: string;
  name: string;
  type: string;
  placeholder: string;
  autoComplete?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm font-bold text-[#3c166b]">
        {label}
      </label>

      <input
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      autoComplete={autoComplete}
      className="min-h-[52px] w-full rounded-lg border border-[#e7dcf7] bg-white px-4 text-[#201629] outline-none transition placeholder:text-[#9a8ba9] focus:border-[#12a3a8] focus:bg-[#fcffff] focus:shadow-[0_0_0_4px_rgba(18,163,168,0.14)]"
      />
    </div>
  );
}

function OptionGroup({
  title,
  name,
  options,
  selected,
  onChange,
}: {
  title: string;
  name: string;
  options: string[];
  selected?: string;
  onChange?: (value: string) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-bold text-[#3c166b]">{title}</legend>

      <div className="grid gap-3 sm:grid-cols-3">
        {options.map((option) => (
          <label
            key={option}
            className="flex min-h-[52px] cursor-pointer items-center justify-center rounded-lg border border-[#e7dcf7] bg-[#fbf8ff] px-4 text-center font-bold text-[#3c166b] transition has-[:checked]:border-[#7c3aed] has-[:checked]:bg-[#f1e8ff] has-[:checked]:shadow-[0_0_0_3px_rgba(124,58,237,0.12)]"
          >
            <input
              type="radio"
              name={name}
              value={option}
              checked={selected ? selected === option : undefined}
              onChange={() => onChange?.(option)}
              className="sr-only"
              required
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function CheckboxGroup({
  title,
  name,
  options,
}: {
  title: string;
  name: string;
  options: string[];
}) {
  return (
    <fieldset>
      <legend className="mb-3 text-sm font-bold text-[#3c166b]">{title}</legend>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {options.map((option) => (
          <label
            key={option}
            className="flex min-h-[52px] cursor-pointer items-center justify-center rounded-lg border border-[#e7dcf7] bg-[#fbf8ff] px-4 text-center font-bold text-[#3c166b] transition has-[:checked]:border-[#7c3aed] has-[:checked]:bg-[#f1e8ff] has-[:checked]:shadow-[0_0_0_3px_rgba(124,58,237,0.12)]"
          >
            <input
              type="checkbox"
              name={name}
              value={option}
              className="sr-only"
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}