Save the file as car.ts
Compile TypeScript to JavaScript:
tsc car.ts

If the tsc command isn’t working, it means your TypeScript compiler is probably not installed globally, or your terminal doesn’t know where to find it.
Install TypeScript globally
Run this in your terminal:
npm install -g typescript
The -g means it’s installed globally, so you can run tsc from anywhere.

tsc complies car.ts to car.js that the brower can understand.

This will generate a car.js file.

Run the compiled JavaScript:
node car.js

The final output after running node car.js;
Car engine started