// Lowers this process — and every child it starts, which inherits it — before the tests run, so a local run leaves the PC
// usable: nice 19 (BelowNormal on Windows). It only ever lowers, and under CI (`CI` set to anything but false or 0) it does
// nothing: a runner is a dedicated machine.
import os from "node:os";

const TARGET = process.platform === "win32" ? os.constants.priority.PRIORITY_BELOW_NORMAL : 19;
const ci = String(process.env.CI ?? "").trim().toLowerCase();
const isCi = ci !== "" && ci !== "false" && ci !== "0";

if (!isCi && os.getPriority(0) < TARGET) os.setPriority(0, TARGET);
