(this["webpackJsonpeasy-chat"]=this["webpackJsonpeasy-chat"]||[]).push([[3],{89:function(e,t,n){"use strict";n(0);var i=n(12),o=n(35);var r=n(11);const a=r.c.div`
    width: ${e=>e.sidebar?"90%":"75%"};
    margin: 1rem 0;
    display: flex;
    flex-direction: ${e=>(e.columnLayout,"row")};
    justify-content: space-between;
    align-items: center;

    @media only screen and (max-width:37.5em) {
        width: 70%;
    }

`,c=r.c.input`
    display: none;
`,l=r.c.label`
    outline: none;
    cursor: pointer;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
`,s=r.c.span`
    width: 3rem;
    height: 3rem;
    border: .5rem solid ${({theme:e})=>e.radioButtonColor};
    border-radius: 50%;
    position: relative;
    margin-right: 1rem;

    @media only screen and (max-width:37.5em) {
        top: -0.3rem;
    }

    &::after {
        content: "";
        display: inline-block;
        height: 1.5rem;
        width: 1.5rem;
        border-radius: 50%;
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background-color: ${({theme:e})=>e.radioButtonInnerColor};
        opacity: 0;
        transition: opacity .2s;
    }

    ${c}:checked + ${l} &::after { 
        opacity: 1;
      }

`,m=r.c.img`
    width: 5rem;

    @media only screen and (max-width:37.5em) {
        width: 6.5rem;
    }
`;var d=n.p+"static/media/sun.e7dba7c7.svg",u=n.p+"static/media/moon.ccb53cd1.svg",h=n(3);t.a=({sidebar:e})=>{const t=Object(i.c)((e=>e.themeReducer.theme)),n=Object(i.b)(),r=e=>{const t=e.target.value;n((e=>({type:o.a.SET_THEME,payload:e}))(t))};return Object(h.jsxs)(a,{sidebar:e,children:[Object(h.jsx)(c,{type:"radio",id:"light-theme",name:"theme",value:"light",onChange:r,checked:"light"===t}),Object(h.jsxs)(l,{htmlFor:"light-theme",children:[Object(h.jsx)(s,{}),Object(h.jsx)(m,{title:"Light Theme",src:d,alt:"Light Theme Logo"})]}),Object(h.jsx)(c,{type:"radio",id:"dark-theme",name:"theme",value:"dark",onChange:r,checked:"dark"===t}),Object(h.jsxs)(l,{htmlFor:"dark-theme",children:[Object(h.jsx)(s,{}),Object(h.jsx)(m,{title:"Dark Theme",src:u,alt:"Dark Theme Logo"})]})]})}},92:function(e,t,n){(function(e){var i="undefined"!==typeof e&&e||"undefined"!==typeof self&&self||window,o=Function.prototype.apply;function r(e,t){this._id=e,this._clearFn=t}t.setTimeout=function(){return new r(o.call(setTimeout,i,arguments),clearTimeout)},t.setInterval=function(){return new r(o.call(setInterval,i,arguments),clearInterval)},t.clearTimeout=t.clearInterval=function(e){e&&e.close()},r.prototype.unref=r.prototype.ref=function(){},r.prototype.close=function(){this._clearFn.call(i,this._id)},t.enroll=function(e,t){clearTimeout(e._idleTimeoutId),e._idleTimeout=t},t.unenroll=function(e){clearTimeout(e._idleTimeoutId),e._idleTimeout=-1},t._unrefActive=t.active=function(e){clearTimeout(e._idleTimeoutId);var t=e._idleTimeout;t>=0&&(e._idleTimeoutId=setTimeout((function(){e._onTimeout&&e._onTimeout()}),t))},n(93),t.setImmediate="undefined"!==typeof self&&self.setImmediate||"undefined"!==typeof e&&e.setImmediate||this&&this.setImmediate,t.clearImmediate="undefined"!==typeof self&&self.clearImmediate||"undefined"!==typeof e&&e.clearImmediate||this&&this.clearImmediate}).call(this,n(33))},93:function(e,t,n){(function(e,t){!function(e,n){"use strict";if(!e.setImmediate){var i,o=1,r={},a=!1,c=e.document,l=Object.getPrototypeOf&&Object.getPrototypeOf(e);l=l&&l.setTimeout?l:e,"[object process]"==={}.toString.call(e.process)?i=function(e){t.nextTick((function(){m(e)}))}:function(){if(e.postMessage&&!e.importScripts){var t=!0,n=e.onmessage;return e.onmessage=function(){t=!1},e.postMessage("","*"),e.onmessage=n,t}}()?function(){var t="setImmediate$"+Math.random()+"$",n=function(n){n.source===e&&"string"===typeof n.data&&0===n.data.indexOf(t)&&m(+n.data.slice(t.length))};e.addEventListener?e.addEventListener("message",n,!1):e.attachEvent("onmessage",n),i=function(n){e.postMessage(t+n,"*")}}():e.MessageChannel?function(){var e=new MessageChannel;e.port1.onmessage=function(e){m(e.data)},i=function(t){e.port2.postMessage(t)}}():c&&"onreadystatechange"in c.createElement("script")?function(){var e=c.documentElement;i=function(t){var n=c.createElement("script");n.onreadystatechange=function(){m(t),n.onreadystatechange=null,e.removeChild(n),n=null},e.appendChild(n)}}():i=function(e){setTimeout(m,0,e)},l.setImmediate=function(e){"function"!==typeof e&&(e=new Function(""+e));for(var t=new Array(arguments.length-1),n=0;n<t.length;n++)t[n]=arguments[n+1];var a={callback:e,args:t};return r[o]=a,i(o),o++},l.clearImmediate=s}function s(e){delete r[e]}function m(e){if(a)setTimeout(m,0,e);else{var t=r[e];if(t){a=!0;try{!function(e){var t=e.callback,n=e.args;switch(n.length){case 0:t();break;case 1:t(n[0]);break;case 2:t(n[0],n[1]);break;case 3:t(n[0],n[1],n[2]);break;default:t.apply(void 0,n)}}(t)}finally{s(e),a=!1}}}}}("undefined"===typeof self?"undefined"===typeof e?this:e:self)}).call(this,n(33),n(34))},96:function(e,t,n){"use strict";n.r(t);var i=n(0),o=n.n(i),r=n(2),a=n(37),c=n(12),l=n(89),s=n(11);const m=s.c.div`
    width: 100vw;
    height: 100vh;   
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 3rem;
`,d=s.c.div`
    box-shadow: 0px 0px 2rem 1px #0e0f11;
    background-image: ${({theme:e})=>e.themeBackground};
    padding: 15rem;
    width: 65rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    @media only screen and (max-width:28.5em) {
        font-size: 2rem;
        padding: 8rem;
        width: 50rem;
    }
`,u=s.c.img`
    width: 50%;
    margin-bottom: 1rem;

    @media only screen and (max-width:28.5em) {
        width: 40%;
    }
`,h=s.c.input`
    margin-top: 2.5rem;
    margin-bottom: 1.5rem;
    width: 80%;
    height: 4.5rem;
    font-size: 2.5rem;

    border: 1px solid #eeeeee;
    padding: 1rem;
    outline: none;
    border-radius: 2rem;
    transition: all .3s;

    &:focus {
        width: 100%;
    }
`,f=s.c.input`
    width: 30%;
    margin-top: 1rem;
    padding: 1rem;
    font-size: 3rem;
    outline: none;
    border-radius: 2rem;
    cursor: pointer;
    border: none;
    box-shadow: 0px 0px 1rem 1px #0e0f11;
    font-family: 'Alegreya', serif;
    font-weight: 700;
    background: ${({theme:e})=>e.buttonColor};
    color: ${({theme:e})=>e.color};

    &:hover {
        background: ${({theme:e})=>e.buttonColorHover};
        color: ${({theme:e})=>e.colorHover};
    }
`;var g=n(36),p=n(92);const b=s.c.div`
    margin: 1rem 0;
    width: 100%;
    display: flex;
    justify-content: center;
    font-size: 1.5rem;
`,v=s.c.div`
    display: flex;
    justify-content: center;
    border-radius: 1rem;
    padding: .5rem .5rem;
    background-color: #d42424;
    color: ${({theme:e})=>e.textColor};
`,A=s.c.div`
    display: flex;
    justify-content: center;
    border-radius: 1rem;
    padding: .5rem .5rem;
    background-color: #f59e0b;
    color: ${({theme:e})=>e.textColor};
`,j=s.c.div`
    display: flex;
    justify-content: center;
    border-radius: 1rem;
    padding: .5rem .5rem;
    background-color: #1a964a;
    color: ${({theme:e})=>e.textColor};
`,x=s.c.h2`
    text-transform: capitalize;
    margin-right: 1rem;
`;var y=n(3);var M=({type:e,message:t})=>{const[n,r]=Object(i.useState)(!0),a=Object(c.b)();let l=null;switch(e){case"error":l=v;break;case"alert":l=A;break;case"success":l=j}return Object(i.useEffect)((()=>{Object(p.setTimeout)((()=>{a(Object(g.a)({type:null,message:null})),r(!1)}),5001)}),[]),Object(y.jsx)(o.a.Fragment,{children:n?Object(y.jsx)(b,{children:Object(y.jsxs)(l,{children:[Object(y.jsx)(x,{children:`${e}!`}),Object(y.jsx)("h2",{children:t})]})}):null})};t.default=()=>{const[e,t]=Object(i.useState)({name:"",room:""}),n=Object(i.useContext)(a.a),s=Object(c.b)(),p=Object(c.c)((e=>e.userReducer.user)),b=Object(c.c)((e=>e.themeReducer.theme)),{type:v,message:A}=Object(c.c)((e=>e.displayMessageReducer)),j=n=>{const{value:i,name:o}=n.target;t({...e,[o]:i})};return Object(i.useEffect)((()=>{p&&n.removeUserFromRoom(p)}),[]),Object(y.jsx)(o.a.Fragment,{children:p?Object(y.jsx)(r.a,{to:"/"}):Object(y.jsx)(m,{children:Object(y.jsxs)("form",{onSubmit:t=>{if(t.preventDefault(),!e.name||!e.room)return window.scrollTo(0,0),void s(Object(g.a)({type:"alert",message:"User Name and Room are required!"}));e.room=e.room.trim().toLowerCase(),n.addUser(e)},children:[v&&A?Object(y.jsx)(M,{type:v,message:A}):null,Object(y.jsxs)(d,{children:[Object(y.jsx)(u,{title:"Home",src:"light"===b?"data:image/png;base64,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":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAMAAACahl6sAAAAb1BMVEUAAAAik4EilYIilYIilYIelIMamYAkkoYglYIhlYEil4Efl4IilYIjlYEil4Eil4IilYMilYIilYIilIIiloMiloIjlYQilIIhloMiloIilYKQyIY+ooOJxYZktIQwm4J8voV4vYVUrIRKqISAwIXaz54QAAAAGnRSTlMAgO732R4KFURlUzGsx1uVcb7itXnQOp0njySV/lAAAAT2SURBVHja7NRbroMwDEVR4zxJCKTh7fkP9KpfbXU/SikhocqawZZ1DEVRFEVRFMXlSCXspE1d+2GoqmHwdW30ZIWScBFSWOPX5jYGRMboCWOIYbw1qzdWZN0jF+3nG0d6C/lt9nrJsUbZunOB0QdYcF1tFWRkaTuHtAu6rl0gB9L6JtBXQuOthDQeFT3SAbBP2SLqR8URLbWABKReOR2Mr1rCuVTbI0WAfavgPMI7RpEw5wWcQwycouKVgH+ul3HHh9gpynM6BfcK4pGto9O4VkIkU8PoRKyZIAZRIZ0MY6zeOErAGTiW6JCSwE5c/xyHH0VVSAlhpeAQtqfEegsHMJyS4wa+JSukDGAl4StipkzM4trzOGYo00gZGSfYSWcw82dcwy4mUGaCgR3aLN7VK2x/o+Ne8hsdn5eYTDuI0MAHdHY7fwgaNrOZ/d1X3MJGi6OsuQU2UQ1lrlGwgVwpe6uE9/64s5ctBWEYDMAZKiAeFXHwctJCufj+zzjDcVSGVCmrNv32WTU/TcpBoPfEAWatvf3wjkVrmBF7HvSHXTwTEG8WqTmXzzHJGATkTmR8b0L7ezHx/gYZ2yYBNNbn5royaqzB6gpmOTKTc74K56/F1KM3LFvfKVB7Vkm/E3sg0gIZKuiRZMhSRg6EybA4tUvDOBDELISEGFKyYfjJuhMbvtPih9nxzO5Sf4nO8PKFjH2Nou7Vn6mlTmkAUZ/Enc2Lg9kF/sTMFqqpVcx47h0T+zA6C/ESRmcNvcV0xX2z8pbIXgkDxnPWwzaMiAwhCSIiQ0g474ZjGcf3RZMcIGG75I4VycKsa9V3Xa+0XxVD2hcth6puKvmramrlT8UgOi/YRXRdyaeq1n5UPHeSEi2pVv7TKh8qHkrrj5a6yYmbcl/xlNsOKLqVRKtdVVBbKNBKLQ1qVxVUASe0oSppUClHFdQJjvYHQtWOKqgjRGhBN9Ko0W4qqAgi+86iKuWmgopAoIVevtG7qaAEoI1OvtE5qqB+2jsb5QRhIAifIQmEHwUEwb7/g3ZE6dTGMlK1k13zvUEGcrlL7nYl4VhIIorl16LZ7Jol/PYsB2LFkqLQJI00afyRpbByLKVupkguH4pTQcJwHXR+Yw/puu2PF3QWsJXRp7E8l9g8zwrInUEzKoPvqJn3OtNjqNQf8HRcDQP479PagI5b/GSgaKD71uZkwAOwNrCjPNcMfM2Z2Id7n8oXAJPfv7NhbClHzrdKiz26d3vsArjgbVL84b0Jxzoshlq6O96BSsg8JdnCywt4Q8fQx/v1GDhwxrVjl0qgEa8A0qm5zhZ9RqAKSxeIYoALPxa6pMhg30OWKmxlQ+8oXMQBbJMF6TasmfBZTA9d9axM5S5M4AV8Nb6bBGjYC1khympCrnonmVwCLdOLcDG8lumKdUgXcFGitvhi2CfanENEWpOISPcHoQi8+0IoAu8a2w4bbnmoNlYYAq/OGVwITtuDQr1/sn8iCLyTIRd+4D1bpOEH3vPngA+8FxtB9MDrGTuCXmV5VpuYLgSz+Sl44L1pR4vnprBkEIwjer9k2QzkpvCAiXZIJ/pDtubBRKyL0Tz4Qp5g/R9A7G3L+1YR9OunqnbbUW4AdBwmbbVzRSo+OP6NSjdDnY1Wnkq2/58NnyRKtX1THuu8MFZegM3c5rV0Xe1cnh0Kk1qJRCKRSCQSiaDxCWDIYENh5ncQAAAAAElFTkSuQmCC",alt:"Chat App Logo"}),Object(y.jsx)("h1",{children:"Easy Chat"}),Object(y.jsx)(h,{maxLength:20,type:"text",placeholder:"Name",autoComplete:"off",value:e.name,name:"name",onChange:j}),Object(y.jsx)(h,{maxLength:20,type:"text",placeholder:"Room",autoComplete:"off",value:e.room,name:"room",onChange:j}),Object(y.jsx)(l.a,{}),Object(y.jsx)(f,{type:"submit",value:"Enter"})]})]})})})}}}]);
//# sourceMappingURL=3.4174e320.chunk.js.map