'use strict';
window.typeset=function(root){
 if(!root||!window.katex)return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const nodes=[];
 while(walker.nextNode()){const t=walker.currentNode;if(t.nodeValue.includes('$')&&!t.parentElement?.closest('.katex,script,style,textarea,code'))nodes.push(t)}
 for(const node of nodes){const s=node.data,f=document.createDocumentFragment();let pos=0;for(const m of s.matchAll(/(\$\$|\$)([\s\S]+?)\1/g)){f.append(s.slice(pos,m.index));const span=document.createElement('span');katex.render(m[2],span,{displayMode:m[1]==='$$',throwOnError:false,output:'htmlAndMathml',trust:false});f.append(span);pos=m.index+m[0].length}if(pos){f.append(s.slice(pos));node.replaceWith(f)}}
};
