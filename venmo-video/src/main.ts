/// <reference path="./globals.d.ts" />
import { s1, s2, s3, s4, s5, s6, s7 } from "./s1";
import { s2 } from "./s2";
import { s3 } from "./s3";
import { s4 } from "./s4";
import { s5 } from "./s5";
import { s6 } from "./s6";
import { s7 } from "./s7";

gsap.registerPlugin(CustomEase, MorphSVGPlugin, MotionPathPlugin);

(window as any).Film = { s1, s2, s3, s4, s5, s6, s7 };
