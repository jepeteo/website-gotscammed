# 📝 Content Creation Guide - GotScammed.org

Guide for writing and adding content to the site.

---

## 📋 Content Priorities

### Phase 1 Launch (Must Have)

1. **8 Scam Type Guides** (in `/content/scams/`)
   - Phishing & Email Scams
   - Romance Scams
   - Investment & Crypto Fraud
   - Online Shopping Scams
   - Phone & SMS Scams
   - Job & Recruitment Scams
   - Crypto & NFT Scams
   - Tech Support Scams

2. **5 Protection Guides** (in `/content/guides/`)
   - Online Safety Basics
   - Safe Online Shopping
   - Social Media Awareness
   - Spotting Fake Websites
   - Password Security

3. **Recovery Guide** (in `/content/recovery/`)
   - Immediate Steps
   - Financial Recovery
   - Emotional Support
   - Report Templates

4. **Legal Pages** (in `/content/legal/`)
   - Privacy Policy
   - Terms of Service
   - Cookie Policy

5. **5+ Scam Alerts** (in `/content/alerts/`)
   - Recent trending scams
   - Monthly roundups

---

## ✍️ Writing Guidelines

### Tone & Style
- **Professional yet accessible**: Like talking to a friend who's an expert
- **Calm and reassuring**: Never alarmist or fear-mongering
- **Empathetic**: Never blame victims
- **Actionable**: Always provide clear next steps
- **Concise**: Short paragraphs, bullet points, clear headers

### Structure for Scam Type Guides

```markdown
---
title: "Phishing & Email Scams"
description: "Learn to recognize phishing attempts..."
category: "phishing"
severity: "critical"
publishedAt: "2025-10-05"
updatedAt: "2025-10-05"
---

# [Scam Type Name]

## What Is It?
Brief 2-3 sentence explanation that anyone can understand.

## How It Works
Step-by-step breakdown of the scam process.

## Warning Signs 🚩
- Red flag 1
- Red flag 2
- Red flag 3
(Use bullet points, 5-8 flags)

## Real-World Examples
### Example 1: [Brief Title]
Short story or scenario (2-3 sentences)

### Example 2: [Brief Title]
Another example

## How to Protect Yourself ✅
1. Prevention tip 1
2. Prevention tip 2
3. Prevention tip 3
(Numbered list, actionable steps)

## If You've Been Targeted
### Immediate Steps
1. Action 1
2. Action 2
3. Action 3

### Next Steps
- Link to [Report a Scam](/report)
- Link to [Recovery Guide](/recovery)

## Additional Resources
- [Official Resource 1](URL)
- [Official Resource 2](URL)

---

**Need help?** Visit our [Resources](/resources) page or [Contact Us](/contact).
```

---

## 📁 File Organization

### Scam Type Guide
```
content/scams/phishing.mdx
content/scams/romance.mdx
content/scams/investment.mdx
etc.
```

### Protection Guide
```
content/guides/online-safety-basics.mdx
content/guides/safe-online-shopping.mdx
etc.
```

### Scam Alert
```
content/alerts/2025-10-paypal-phishing.mdx
content/alerts/2025-10-crypto-surge.mdx
etc.
```

---

## 🎨 Content Best Practices

### 1. Headlines
- **Bad**: "Phishing Scams Are Everywhere"
- **Good**: "How to Recognize Phishing Emails (With Examples)"

### 2. Language
- **Bad**: "You're an idiot if you fall for this"
- **Good**: "These scams are sophisticated and can fool anyone"

### 3. Examples
- Always anonymize real stories
- Use "Sarah" or "John" instead of real names
- Change specific details

### 4. Links
- Only link to official authorities
- Never link to suspicious sites (even as examples)
- Use `rel="nofollow"` for external links

---

## 📊 SEO Optimization

### For Each Page
- **Title**: 50-60 characters
- **Description**: 150-160 characters
- **Keywords**: 5-10 relevant terms
- **Headings**: Use H2, H3 properly
- **Images**: Add alt text

### Example Metadata
```tsx
export const metadata: Metadata = {
  title: "Phishing Scams: How to Recognize & Avoid Them",
  description: "Learn to identify phishing emails, fake websites, and social engineering attempts. Complete guide with examples and prevention tips.",
  keywords: ["phishing", "email scams", "fake websites", "online security"],
};
```

---

## 🖼️ Images & Media

### Image Guidelines
- **Format**: WebP for photos, SVG for icons
- **Size**: Max 200KB per image
- **Dimensions**: 1200x630 for social sharing, 800x600 for content
- **Alt text**: Always describe what's shown
- **Location**: `/public/images/[category]/`

### Screenshot Guidelines
For showing scam examples:
1. **Blur** all personal information
2. **Redact** email addresses and phone numbers
3. **Watermark** with "EXAMPLE - DO NOT TRUST"
4. **Add** red arrows/highlights for warning signs

---

## ✅ Content Quality Checklist

Before publishing, verify:

- [ ] No grammatical errors
- [ ] All links work
- [ ] Images have alt text
- [ ] Mobile-friendly formatting
- [ ] Proper heading hierarchy (H1 → H2 → H3)
- [ ] Clear call-to-action
- [ ] Links to related content
- [ ] Metadata complete
- [ ] Facts are accurate and sourced
- [ ] No victim-blaming language

---

## 📅 Content Calendar (Suggested)

### Week 1: Foundation
- Privacy Policy
- Terms of Service
- Cookie Policy

### Week 2: Scam Types (Part 1)
- Phishing & Email Scams
- Romance Scams
- Investment Fraud
- Shopping Scams

### Week 3: Scam Types (Part 2)
- Phone & SMS Scams
- Job Scams
- Crypto Scams
- Tech Support Scams

### Week 4: Guides
- Online Safety Basics
- Safe Shopping Guide
- Password Security
- Spotting Fake Websites

### Week 5: Recovery & Alerts
- Recovery Guide
- 3-5 Recent Scam Alerts

---

## 🎯 High-Value Keywords to Target

### Primary (High Volume)
- "how to avoid scams"
- "phishing email examples"
- "romance scam red flags"
- "report a scam"
- "investment scam warning signs"

### Long-tail (Specific)
- "how to recognize fake shopping websites"
- "what to do if you've been scammed online"
- "how to recover money from online scam"
- "signs of crypto scam"

---

## 📖 Research Sources (Trusted)

When writing content, cite these authorities:

### Government Agencies
- FBI IC3: https://www.ic3.gov
- FTC: https://www.ftc.gov
- CISA: https://www.cisa.gov
- UK Action Fraud: https://www.actionfraud.police.uk

### Organizations
- AARP Fraud Watch: https://www.aarp.org/money/scams-fraud/
- Better Business Bureau: https://www.bbb.org/scamtracker
- Europol: https://www.europol.europa.eu

### Tech Companies
- Google Safety Center
- Microsoft Security Blog
- Meta Safety Center

---

## 💡 Content Ideas

### Seasonal Content
- **Holiday Shopping**: November-December
- **Tax Scams**: January-April
- **Summer Job Scams**: May-August
- **Back to School**: August-September

### Trending Topics
- Monitor r/Scams on Reddit
- Check Google Trends
- Follow @FTC on Twitter
- Read BBB Scam Tracker

### Evergreen Content
- "10 Red Flags of Online Scams"
- "Complete Guide to Protecting Your Identity"
- "How Scammers Choose Their Victims"
- "The Psychology of Scams"

---

## 🚀 Quick Start Template

Copy this for new scam type guides:

```mdx
---
title: "[Scam Type Name]"
description: "Brief description here"
category: "category-slug"
severity: "critical|high|medium"
publishedAt: "2025-10-05"
---

# [Scam Type Name]

## What Is It?
[2-3 sentences]

## Warning Signs 🚩
- Flag 1
- Flag 2
- Flag 3

## How to Protect Yourself
1. Step 1
2. Step 2
3. Step 3

## If You've Been Scammed
[Link to recovery guide]

---
**Report this scam:** [Report Page](/report)
```

---

## 📧 Need Help?

Questions about content:
- Email: hello@gotscammed.org
- Check existing pages for examples
- Review this guide

---

**Ready to write? Start with the highest-risk scam types first!** 🎯
