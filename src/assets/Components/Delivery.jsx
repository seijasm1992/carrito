import React from "react";

export default function Delivery(){
    return (
        <div className="w-full px-8 mt-8">
            <div className="px-2 py-4 bg-[#FCF8F5] rounded-lg shadow-sm flex items-center gap-2">
                <span><img src="/images/icon-carbon-neutral.svg" alt=""  className="w-8 h-8" /></span>
                <p className="text-sm whitespace-nowrap">This is a <span className="font-semibold text-[#342B29]">carbon-neutral</span> delivery</p>
            </div>
        </div>
    )
}