import { useState } from "react";

export default function Counter({Count}) {
    return(
        <>
        <p className="count"  >
           {Count}
        </p>
        </>
    );
}