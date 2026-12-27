export type Category = { slug: string; name: string; icon: string; hint: string };
export const CATEGORIES: Category[] = [
  { slug: "large-appliances", name: "أجهزة منزلية كبيرة", icon: "🧺", hint: "ثلاجات وغسالات وبوتاجازات" },
  { slug: "small-appliances", name: "أجهزة منزلية صغيرة", icon: "🍳", hint: "خلاطات وأير فراير ومكانس" },
  { slug: "air-conditioners", name: "تكييفات", icon: "❄️", hint: "سبليت وشباك وإنفرتر" },
  { slug: "tvs", name: "شاشات وتلفزيونات", icon: "📺", hint: "سمارت و4K وريسيفر" },
  { slug: "mobiles", name: "موبايلات وإكسسوارات", icon: "📱", hint: "هواتف وسماعات وشواحن" },
  { slug: "personal-care", name: "عناية شخصية", icon: "✨", hint: "أجهزة شعر وبشرة" },
  { slug: "heaters", name: "سخانات", icon: "🔥", hint: "كهرباء وغاز وفوري" },
  { slug: "electronics", name: "إلكترونيات", icon: "🎧", hint: "صوتيات وملحقات" },
];
export const categoryName = (slug: string) => CATEGORIES.find((c) => c.slug === slug)?.name ?? slug;
