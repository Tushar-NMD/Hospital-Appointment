// import Link from "next/link";

// const focusRing =
//   "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#10233F]";

// export default function CTA() {
//   return (
//     <section className="bg-white py-16 sm:py-24">
//       <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
//         <div className="grid gap-8 rounded-2xl bg-[#10233F] p-8 sm:p-12 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16">
//           <div>
//             <h2 className="font-display text-[28px] font-bold leading-tight tracking-tight text-white sm:text-4xl">
//               Book your visit and get your token
//             </h2>
//             <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-slate-300">
//               Create a free patient account, choose a doctor and track your
//               place in the queue.
//             </p>
//           </div>

//           <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
//             <Link
//               href="/auth/register?role=patient"
//               className={`rounded-lg bg-white px-6 py-3.5 text-center font-semibold text-[#10233F] transition-colors hover:bg-blue-50 ${focusRing}`}
//             >
//               Register as patient
//             </Link>
//             <Link
//               href="/auth/register?role=doctor"
//               className={`rounded-lg border border-white/30 px-6 py-3.5 text-center font-semibold text-white transition-colors hover:bg-white/10 ${focusRing}`}
//             >
//               Register as doctor
//             </Link>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }