(this["webpackJsonpeasy-chat"]=this["webpackJsonpeasy-chat"]||[]).push([[4],{89:function(e,t,r){"use strict";r(0);var o=r(12),n=r(35);var i=r(11);const c=i.c.div`
    width: ${e=>e.sidebar?"90%":"75%"};
    margin: 1rem 0;
    display: flex;
    flex-direction: ${e=>(e.columnLayout,"row")};
    justify-content: space-between;
    align-items: center;

    @media only screen and (max-width:37.5em) {
        width: 70%;
    }

`,a=i.c.input`
    display: none;
`,d=i.c.label`
    outline: none;
    cursor: pointer;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
`,s=i.c.span`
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

    ${a}:checked + ${d} &::after { 
        opacity: 1;
      }

`,m=i.c.img`
    width: 5rem;

    @media only screen and (max-width:37.5em) {
        width: 6.5rem;
    }
`;var l=r.p+"static/media/sun.e7dba7c7.svg",h=r.p+"static/media/moon.ccb53cd1.svg",b=r(3);t.a=({sidebar:e})=>{const t=Object(o.c)((e=>e.themeReducer.theme)),r=Object(o.b)(),i=e=>{const t=e.target.value;r((e=>({type:n.a.SET_THEME,payload:e}))(t))};return Object(b.jsxs)(c,{sidebar:e,children:[Object(b.jsx)(a,{type:"radio",id:"light-theme",name:"theme",value:"light",onChange:i,checked:"light"===t}),Object(b.jsxs)(d,{htmlFor:"light-theme",children:[Object(b.jsx)(s,{}),Object(b.jsx)(m,{title:"Light Theme",src:l,alt:"Light Theme Logo"})]}),Object(b.jsx)(a,{type:"radio",id:"dark-theme",name:"theme",value:"dark",onChange:i,checked:"dark"===t}),Object(b.jsxs)(d,{htmlFor:"dark-theme",children:[Object(b.jsx)(s,{}),Object(b.jsx)(m,{title:"Dark Theme",src:h,alt:"Dark Theme Logo"})]})]})}},95:function(e,t,r){"use strict";r.r(t);var o=r(0),n=r.n(o),i=r(12),c=r(2),a=r(37),d=r(11);const s=d.c.div`
    display: flex;
    flex-shrink: 0;
    padding: 2.5rem;
    width: 100%;
    background-image: ${({theme:e})=>e.themeBackground};

    @media only screen and (max-width:45em) {
        justify-content: center;
        margin: 0 0;
        border-radius: 0;
        padding: 1rem 2.5rem;
    }
`,m=d.c.div`
    display: flex; 
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 100%;
    position: relative;
`,l=d.c.form`
    display: flex;
    align-items: center;
    flex-grow: 1;
    margin-right: 2rem;

    @media only screen and (max-width:45em) {
        align-items: center;
        flex-direction: column;
    }
`,h=d.c.textarea`
    color: #eeeeee;
    font-size: 2.5rem;
    width: 100%;
    padding: 2rem;
    margin: 0 1.6rem 3rem 0;
    border-radius: 2rem;
    outline: none;
    resize: none;
    color: ${({theme:e})=>e.textColor};
    background: ${({theme:e})=>e.background};
    
    @media only screen and (max-width:45em) {
        margin: 0;
    }
`,b=d.c.button`
    width: 10rem;
    margin-bottom: 3rem;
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
    
    @media only screen and (max-width:45em) {
        height: 6rem;
        width: 11rem;
        margin-top: 4rem;
        margin-bottom: 2rem;
    } 
`,u=d.c.p`
    position: absolute;
    bottom: -.5rem;
    left: 0;
    font-size: 2rem;
    color: ${({theme:e})=>e.textColor};

    @media only screen and (max-width:45em) {
        left: .5rem;
        bottom: -2.5rem;
    }
`;var x=r(3);let g=!1;var j=()=>{const e=Object(o.useContext)(a.a),t={text:"",user:Object(i.c)((e=>e.userReducer.user)),createdAt:null},[r,c]=Object(o.useState)(t),d=Object(o.useRef)(),j=o=>{null===o||void 0===o||o.preventDefault(),r.text&&r.text.trim()?(e.addMessage({...r,createdAt:new Date}),c({...t}),d.current&&d.current.focus()):d.current&&d.current.focus()};return Object(x.jsx)(n.a.Fragment,{children:Object(x.jsx)(s,{children:Object(x.jsxs)(l,{children:[Object(x.jsxs)(m,{children:[Object(x.jsx)(h,{ref:d,type:"text",name:"message",value:r.text,placeholder:"Your Message",onChange:e=>{let{value:t}=e.target;g||(t=t.trim()),g=!1,c({...r,text:t})},onKeyDown:e=>{const{keyCode:t,shiftKey:r}=e;13!==t||r?g=!0:j()},required:!0,autoComplete:"off"}),Object(x.jsx)(u,{children:"Press shift + Enter for line break."})]}),Object(x.jsx)(b,{onClick:j,children:"Send"})]})})})},p=r(50),f=r(90),w=r.n(f);const O=d.c.div`
    flex-grow: 1;
    padding: 1.2rem 2.4rem 0 2.4rem;
    overflow-y: scroll;
    color: ${({theme:e})=>e.textColor};

    /* width */
    &::-webkit-scrollbar {
        width: 1.5rem;
    }

    /* Track */
    &::-webkit-scrollbar-track {
        box-shadow: inset 0 0 5px ${({theme:e})=>e.scrollColor};
        border-radius: 10px;
    }

    /* Handle */
    &::-webkit-scrollbar-thumb {
        background: ${({theme:e})=>e.scrollColor};
        border-radius: 10px;
    }
`,y=d.c.div`
    font-size: 3rem;
    margin-bottom: 3rem;
    background-image: ${({theme:e})=>e.themeBackground};
    padding: 2rem 3rem;
    border-radius: 2rem;

    @media only screen and (max-width: 45em) {
        font-size: 2.5rem;
    }
`,k=d.c.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    font-weight: 600;
    text-transform: capitalize;
`,v=d.c.p`
    margin-right: 10rem;
`,$=d.c.p`
    margin-left: auto;
`;var C=()=>{const e=Object(i.c)((e=>e.messageReducer.messages)),t=Object(i.c)((e=>e.userReducer.user));let r=null;const c=Object(o.useRef)();return Object(o.useEffect)((()=>{c.current&&c.current.scrollIntoView()}),[e]),e&&(r=e.map(((e,r)=>t&&e&&e.user&&e.user.room===t.room?Object(x.jsxs)(y,{ref:c,children:[Object(x.jsx)(k,{children:e.user&&e.user.name?Object(x.jsxs)(n.a.Fragment,{children:[Object(x.jsx)(v,{children:e.user.name}),Object(x.jsx)($,{children:w()(e.createdAt).format("DD MMM YYYY, h:mm a")})]}):null}),e.user&&e.user.name?Object(x.jsx)(n.a.Fragment,{children:e.text.split("\n").map(((e,t)=>Object(x.jsx)("p",{children:e},t)))}):Object(x.jsxs)(k,{children:[Object(x.jsx)("p",{children:e.text}),Object(x.jsx)($,{children:w()(e.createdAt).format("DD MMM YYYY, h:mm a")})]})]},r):null))),Object(x.jsx)(O,{children:r})},z=r(89);const D=d.c.div`
    height: 100vh;
    color: ${({theme:e})=>e.textColor};
    background: ${({theme:e})=>e.background};
    border-right: 1px solid grey;
    width: 40rem;
    overflow-y: auto;
    display: flex;
    flex-direction: column;

    @media only screen and (max-width:45em) {
        width: 100%;
        height: 30%;
        border-right: none;
        border-bottom: 1px solid grey;
    }

     /* width */
     &::-webkit-scrollbar {
        width: 1.5rem;
    }

    /* Track */
    &::-webkit-scrollbar-track {
        box-shadow: inset 0 0 5px ${({theme:e})=>e.scrollColor};
        border-radius: 10px;
    }

    /* Handle */
    &::-webkit-scrollbar-thumb {
        background: ${({theme:e})=>e.scrollColor};
        border-radius: 10px;
    }
`,M=d.c.div`
    font-weight: 400;
    font-size: 3rem;
    text-transform: capitalize;
    padding: 2rem; 
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    background-image: ${({theme:e})=>e.themeBackground};
    color: ${({theme:e})=>e.color};
    
    @media only screen and (max-width:45em) {
        padding: 1rem; 
    }
`,R=d.c.button`
    width: 10rem;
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
`,Y=d.c.div`
    height: 100%;
    text-transform: capitalize;
`,T=d.c.h3`
    font-weight: 500;
    font-size: 3rem;
    margin-bottom: 4px;
    padding: 1.2rem 2.4rem 0 2.4rem;
`,F=d.c.ul`
    list-style-type: none;
    font-size: 2.5rem;
    font-weight: 300;
    padding: 1.2rem 2.4rem 0 2.4rem;
    overflow-x: auto;

    @media only screen and (max-width:45em) {
        display: flex;
        flex-wrap: wrap;
        padding: 0 2.4rem;

        li {
            &:not(:last-child) {
                margin-bottom: 0;
                margin-right: 5rem;
            }
        }
    }

    li {
        margin-bottom: 3rem;
    }

`;var H=()=>{const e=Object(i.c)((e=>e.roomReducer.room));let t=null;const r=Object(c.g)();if(!e)return null;t=e.users.map(((e,t)=>Object(x.jsx)("li",{children:`${e.name}`},t)));return Object(x.jsxs)(D,{children:[Object(x.jsxs)(M,{children:[Object(x.jsx)("h2",{children:e.name}),Object(x.jsx)(z.a,{sidebar:!0}),Object(x.jsx)(R,{onClick:()=>{r.push("/login")},children:"Leave"})]}),Object(x.jsxs)(Y,{children:[Object(x.jsx)(T,{children:"Users"}),Object(x.jsx)(F,{children:t})]})]})};const A=d.c.div`
    display: flex;
    height: 100vh;

    @media only screen and (max-width:45em) {
        flex-direction: column;
    }
`,L=d.c.div`
    flex-grow: 1;
    display: flex;
    flex-direction: column;
    width: 80%;
    background: ${({theme:e})=>e.background};

    @media only screen and (max-width:45em) {
        max-height: 70vh;
        width: 100%;
    }
`;t.default=()=>{const e=Object(i.c)((e=>e.userReducer.user)),t=Object(i.c)((e=>e.roomReducer.room));return e?Object(x.jsx)(n.a.Fragment,{children:t?Object(x.jsx)(A,{children:Object(x.jsxs)(n.a.Fragment,{children:[Object(x.jsx)(H,{}),Object(x.jsxs)(L,{children:[Object(x.jsx)(C,{}),Object(x.jsx)(j,{})]})]})}):Object(x.jsx)(p.a,{})}):Object(x.jsx)(c.a,{to:"/login"})}}}]);
//# sourceMappingURL=4.431aefb5.chunk.js.map