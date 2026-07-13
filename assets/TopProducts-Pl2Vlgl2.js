import{t as e}from"./jsx-runtime-CBD9r_Rc.js";import{n as t}from"./axios-FOvfbo8R.js";import{t as n}from"./trending-up-DXM3WlgZ.js";var r=e();function i({data:e}){return(0,r.jsxs)(t.div,{initial:{opacity:0,x:20},whileInView:{opacity:1,x:0},viewport:{once:!0},className:`\r
        bg-card-bg\r
        border border-border\r
        rounded-2xl\r
        shadow-md\r
        p-6\r
        h-full\r
        flex flex-col\r
      `,children:[(0,r.jsxs)(`div`,{className:`flex items-center justify-between mb-4`,children:[(0,r.jsx)(`h2`,{className:`text-lg font-semibold text-text-primary`,children:`Top Productos`}),(0,r.jsx)(n,{className:`w-4 h-4 text-green-500`})]}),(0,r.jsx)(`div`,{className:`flex-1 overflow-y-auto pr-2 space-y-4`,children:e.map(e=>(0,r.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,r.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,r.jsx)(`img`,{src:e.thumbnail,alt:e.title,className:`\r
                        w-12\r
                        h-12\r
                        rounded-lg\r
                        object-cover\r
                        border\r
                        border-border\r
                        bg-white\r
                    `}),(0,r.jsxs)(`div`,{children:[(0,r.jsx)(`p`,{className:`text-sm font-medium text-text-primary`,children:e.title}),(0,r.jsxs)(`p`,{className:`text-xs text-text-secondary`,children:[e.sales,` ventas`]})]})]}),(0,r.jsxs)(`div`,{className:`text-right`,children:[(0,r.jsxs)(`p`,{className:`text-sm font-semibold text-text-primary`,children:[`$`,e.revenue.toLocaleString()]}),(0,r.jsx)(`p`,{className:`text-xs text-text-secondary`,children:`revenue`})]})]},e.id))})]})}export{i as default};