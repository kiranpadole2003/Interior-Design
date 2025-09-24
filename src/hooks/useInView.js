import { useEffect, useRef, useState } from 'react';


export default function useInView(options) {
const ref = useRef();
const [isVisible, setIsVisible] = useState(false);


useEffect(() => {
const el = ref.current;
if (!el) return;
const obs = new IntersectionObserver(
(entries) => {
entries.forEach((entry) => {
if (entry.isIntersecting) {
setIsVisible(true);
obs.unobserve(el);
}
});
},
{ threshold: 0.15, ...options }
);
obs.observe(el);
return () => obs.disconnect();
}, [ref, options]);


return [ref, isVisible];
}