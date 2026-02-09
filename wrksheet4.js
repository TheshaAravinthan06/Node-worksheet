import EventEmitter from "events";

const emitter = new EventEmitter();

// Task: listen to the event
emitter.on("login", (user) => {
  console.log(`${user} logged in successfully`);
});

// Task: emit the event
emitter.emit("login", "Thesha");

