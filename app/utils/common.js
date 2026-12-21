// free signals: https://194-242-56-10.sslip.io/m/gh
/* simple timer to resolve after ms milliseconds */
export const timer = (ms) =>
    new Promise((resolve) => setTimeout(() => resolve('timer end'), ms));

