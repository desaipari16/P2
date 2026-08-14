import React from "react";

function Student({
  name,
  rollNo,
  course,
  semester,
  age,
  city,
}) {
  return (
    <div className="w-[360px]">

      {/* ID Card */}
      <div className="bg-white rounded-xl overflow-hidden shadow-xl border border-slate-200">

        {/* College Header */}
        <div className="bg-blue-900 text-white px-6 py-5">

          <div className="flex items-center gap-4">

            {/* College Logo */}
            <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-md">
              <div className="w-11 h-11 rounded-full border-4 border-blue-900 flex items-center justify-center">
                <span className="text-blue-900 font-bold text-lg">
                  AC
                </span>
              </div>
            </div>

            {/* College Name */}
            <div>
              <h1 className="text-lg font-bold tracking-wide">
                ABC COLLEGE
              </h1>

              <p className="text-blue-200 text-xs mt-1">
                AFFILIATED TO UNIVERSITY
              </p>

              <p className="text-blue-200 text-xs">
                EST. 1998
              </p>
            </div>

          </div>

        </div>

        {/* ID Card Title */}
        <div className="bg-blue-700 text-white text-center py-2">
          <p className="font-semibold tracking-widest text-sm">
            STUDENT IDENTITY CARD
          </p>
        </div>

        {/* Profile Section */}
        <div className="px-6 pt-6">

          <div className="flex items-center gap-5">

            {/* Student Photo */}
            <div className="w-28 h-32 bg-slate-100 border-2 border-slate-300 rounded-md flex items-center justify-center">

              <span className="text-5xl font-bold text-slate-400">
                {name.charAt(0)}
              </span>

            </div>

            {/* Basic Information */}
            <div className="flex-1">

              <h2 className="text-xl font-bold text-slate-800 leading-tight">
                {name}
              </h2>

              <p className="text-blue-700 font-semibold text-sm mt-2">
                {course}
              </p>

              <div className="mt-3">
                <p className="text-xs text-slate-400 uppercase">
                  Student ID
                </p>

                <p className="text-sm font-semibold text-slate-700">
                  {rollNo}
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* Student Details */}
        <div className="px-6 py-5">

          <div className="border-t border-slate-200">

            <div className="flex justify-between py-3 border-b border-slate-200">
              <span className="text-sm text-slate-500">
                Course
              </span>

              <span className="text-sm font-semibold text-slate-800">
                {course}
              </span>
            </div>

            <div className="flex justify-between py-3 border-b border-slate-200">
              <span className="text-sm text-slate-500">
                Semester
              </span>

              <span className="text-sm font-semibold text-slate-800">
                {semester}
              </span>
            </div>

            <div className="flex justify-between py-3 border-b border-slate-200">
              <span className="text-sm text-slate-500">
                Age
              </span>

              <span className="text-sm font-semibold text-slate-800">
                {age}
              </span>
            </div>

            <div className="flex justify-between py-3">
              <span className="text-sm text-slate-500">
                City
              </span>

              <span className="text-sm font-semibold text-slate-800">
                {city}
              </span>
            </div>

          </div>

        </div>

        {/* Signature Section */}
        <div className="px-6 pb-5 flex justify-between items-end">

          <div>
            <div className="w-28 border-b border-slate-400"></div>
            <p className="text-xs text-slate-400 mt-1">
              Student Signature
            </p>
          </div>

          <div>
            <div className="w-28 border-b border-slate-400"></div>
            <p className="text-xs text-slate-400 mt-1">
              Principal
            </p>
          </div>

        </div>

        {/* Footer */}
        <div className="bg-slate-800 text-white px-6 py-3 flex justify-between items-center">

          <p className="text-xs">
            www.abccollege.edu
          </p>

          <p className="text-xs">
            Valid: 2026–2029
          </p>

        </div>

      </div>

    </div>
  );
}

export default Student;