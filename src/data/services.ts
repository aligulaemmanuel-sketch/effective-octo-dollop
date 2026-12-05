export const webServices = [
  ["Landing page", "15,000"], ["Business website", "25,000"],
  ["Portfolio website", "20,000"], ["E-commerce website", "65,000"],
  ["M-Pesa integration", "20,000"], ["Booking system", "50,000"],
  ["Inventory management system", "60,000"], ["Custom web application", "120,000"]
] as const;

export const pricingCategories = [
  {
    name: "Web & Software",
    items: webServices.map(([name, price]) => [name, `KSh ${price}`] as const)
  },
  {
    name: "AWS Cloud",
    items: [
      ["AWS account setup", "KSh 4,000"], ["Website cloud deployment", "KSh 8,000"],
      ["Cloud storage setup", "KSh 5,000"], ["Backup configuration", "KSh 5,000"],
      ["AWS billing review & budget-alert setup (one-time)", "KSh 3,000"],
      ["Cloud consultation (per hour)", "KSh 3,000/hour"],
      ["AWS cloud maintenance", "KSh 10,000/month"]
    ] as const
  },
  {
    name: "Photography",
    items: [
      ["Portrait photography", "KSh 2,500"], ["Product photography", "KSh 3,500"],
      ["Business photography", "KSh 5,000"], ["Event photography", "KSh 8,000"],
      ["Personal branding shoot", "KSh 5,000"]
    ] as const
  },
  {
    name: "Video & Support",
    items: [
      ["Short promotional video", "KSh 5,000"], ["Social media reel editing", "KSh 1,000"],
      ["Business promotional video", "KSh 10,000"], ["Event videography", "KSh 12,000"],
      ["Video editing", "KSh 2,000"], ["Monthly social media content", "KSh 15,000"],
      ["Website maintenance", "KSh 5,000/month"], ["Website updates", "KSh 2,000"],
      ["Social media content management", "KSh 10,000/month"], ["Technical support", "KSh 3,000/month"]
    ] as const
  }
] as const;
