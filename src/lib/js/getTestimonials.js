import { supabase } from "./supabaseClient";

export async function generateDailyTestimonials(testimonials) {
  const { data, error } = await supabase
    .from('testimonials')
    .select()

  if (error !== null) {
    console.error("An error has occured, please try later. ", error)
    return null;
  }
  
  function gen(count, min, max) {
    if (count > (max - min + 1)) throw new Error("Count exceeds available unique numbers in range");
    
    const udn = Math.floor(Date.now() / 86400000);
    let s = udn;
    const rand = () => {
      s = (s * 1664525 + 1013904223) & 0xffffffff;
      return (s >>> 0) / 0xffffffff;
    };
  
    const pool = Array.from({ length: max - min + 1 }, (_, i) => min + i);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, count);
  }
  
  if (testimonials > data.length) testimonials = data.length

  const dailyTestimonialsID = gen(testimonials, 0, data.length - 1)

  dailyTestimonialsID.sort((a, b) => a - b)

  return dailyTestimonialsID.map(id => data[id])
}