"use client";

import dynamic from "next/dynamic";

export const ContactMap = dynamic(() => import("./map-component"), { ssr: false });
