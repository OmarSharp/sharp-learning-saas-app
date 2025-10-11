import React from 'react';
import {PricingTable} from "@clerk/nextjs";

const Subscription = () => {
    return (
        <div>
          <h1 className="text-3xl font-bold flex items-center justify-center mb-5 bg-slate-800">
              My Subscription</h1>
            <PricingTable />
        </div>
    );
};

export default Subscription;