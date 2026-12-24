// say(who, text, options)
//   mood / pmood   face of the left / right character
//   hold, think    pause after / typing time before, in seconds
//   pts            [who, amount] changes that character's lives or meter once the line is finished
export const say = (who, text, o = {}) => ({ k: "msg", who, text, ...o });
