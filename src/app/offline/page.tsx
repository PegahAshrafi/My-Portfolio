"use client";
import React from "react";
const OfflinePage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-[#e7d3a7] text-[#5b0f18]">
      <h1 className="text-3xl font-bold mb-4">ارتباط اینترنت برقرار نیست</h1>
      <p className="text-lg opacity-80 mb-6">
        به نظر می‌رسد دسترسی شما به اینترنت قطع شده است. بعد از اتصال مجدد، صفحه
        را رفرش کنید.
      </p>
      <button
        onClick={() => window.location.reload()}
        className="px-6 py-2 rounded-lg bg-[#5b0f18] text-[#e7d3a7] font-medium transition hover:opacity-90"
      >
        تلاش مجدد
      </button>
    </div>
  );
};

export default OfflinePage;
