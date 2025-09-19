-- Insert sample articles (these will be visible to all users)
INSERT INTO public.articles (title, slug, excerpt, content, category, tags, status, is_critical, read_time, published_at, author_id) VALUES
(
  'Critical: New Zero-Day Vulnerability in Popular VPN Software',
  'critical-vpn-zero-day-vulnerability',
  'A critical zero-day vulnerability has been discovered in widely-used VPN software, potentially affecting millions of users worldwide.',
  '# Critical VPN Vulnerability Alert

A severe zero-day vulnerability (CVE-2024-XXXX) has been identified in several popular VPN applications, potentially exposing user traffic and credentials.

## Impact
- Affects over 10 million users globally
- Allows remote code execution
- Potential data exfiltration

## Immediate Actions Required
1. Update VPN software immediately
2. Change VPN credentials
3. Monitor network traffic for anomalies

## Technical Details
The vulnerability exists in the authentication module and can be exploited through specially crafted packets.',
  'Threat-Alert',
  ARRAY['VPN', 'Zero-Day', 'Critical', 'Security'],
  'published',
  true,
  5,
  NOW() - INTERVAL '2 hours',
  (SELECT id FROM auth.users LIMIT 1)
),
(
  'Understanding Network Segmentation: A Beginner''s Guide',
  'network-segmentation-beginners-guide',
  'Learn the fundamentals of network segmentation and how it can improve your organization''s security posture.',
  '# Network Segmentation: A Comprehensive Guide

Network segmentation is a critical security practice that involves dividing a network into smaller, isolated segments.

## What is Network Segmentation?
Network segmentation creates boundaries within your network infrastructure, limiting the potential impact of security breaches.

## Benefits
- **Improved Security**: Limits lateral movement of attackers
- **Better Performance**: Reduces network congestion
- **Compliance**: Helps meet regulatory requirements
- **Easier Management**: Simplifies network administration

## Implementation Strategies
1. **Physical Segmentation**: Using separate hardware
2. **Virtual Segmentation**: Using VLANs and software-defined networking
3. **Micro-segmentation**: Granular control at the workload level

## Best Practices
- Start with a network audit
- Identify critical assets
- Implement least privilege access
- Monitor and maintain segments regularly',
  'Tutorial',
  ARRAY['Networking', 'Security', 'Beginner'],
  'published',
  false,
  8,
  NOW() - INTERVAL '1 day',
  (SELECT id FROM auth.users LIMIT 1)
),
(
  'The Rise of AI-Powered Cyber Attacks in 2024',
  'ai-powered-cyber-attacks-2024',
  'Exploring how artificial intelligence is being weaponized by cybercriminals and what organizations can do to defend against these evolving threats.',
  '# AI-Powered Cyber Attacks: The New Frontier

As artificial intelligence becomes more accessible, cybercriminals are leveraging these technologies to create more sophisticated and effective attacks.

## Current Trends
- **Deepfake Social Engineering**: AI-generated audio and video for impersonation
- **Automated Vulnerability Discovery**: AI tools scanning for zero-days
- **Intelligent Phishing**: Personalized attacks using AI analysis
- **Evasive Malware**: AI-powered malware that adapts to defenses

## Case Studies
Recent incidents have shown the effectiveness of AI-enhanced attacks, with success rates increasing by 300% compared to traditional methods.

## Defense Strategies
1. **AI-Powered Defense**: Fight fire with fire
2. **Enhanced Training**: Educate users about AI-generated content
3. **Zero Trust Architecture**: Assume breach mentality
4. **Continuous Monitoring**: Real-time threat detection

## Looking Ahead
The arms race between AI-powered attacks and defenses will define cybersecurity in the coming years.',
  'News',
  ARRAY['AI', 'Cybersecurity', 'Trends', '2024'],
  'published',
  false,
  6,
  NOW() - INTERVAL '3 days',
  (SELECT id FROM auth.users LIMIT 1)
);

-- Insert sample courses
INSERT INTO public.courses (title, slug, description, difficulty, category, is_published, instructor_id) VALUES
(
  'Cybersecurity Fundamentals',
  'cybersecurity-fundamentals',
  'A comprehensive introduction to cybersecurity concepts, covering threat landscapes, risk management, and basic security controls.',
  'Beginner',
  'Cybersecurity',
  true,
  (SELECT id FROM auth.users LIMIT 1)
),
(
  'Advanced Network Security',
  'advanced-network-security',
  'Deep dive into network security protocols, intrusion detection systems, and advanced threat hunting techniques.',
  'Advanced',
  'Networking',
  true,
  (SELECT id FROM auth.users LIMIT 1)
),
(
  'Cloud Security Essentials',
  'cloud-security-essentials',
  'Learn to secure cloud environments across AWS, Azure, and Google Cloud platforms with hands-on labs.',
  'Intermediate',
  'Cloud',
  true,
  (SELECT id FROM auth.users LIMIT 1)
);

-- Insert sample course modules
INSERT INTO public.course_modules (course_id, title, slug, module_order) VALUES
((SELECT id FROM public.courses WHERE slug = 'cybersecurity-fundamentals'), 'Introduction to Cybersecurity', 'intro-to-cybersecurity', 1),
((SELECT id FROM public.courses WHERE slug = 'cybersecurity-fundamentals'), 'Threat Landscape', 'threat-landscape', 2),
((SELECT id FROM public.courses WHERE slug = 'cybersecurity-fundamentals'), 'Risk Management', 'risk-management', 3);

-- Insert sample lessons
INSERT INTO public.course_lessons (module_id, title, slug, lesson_order, lesson_type, content, duration) VALUES
((SELECT id FROM public.course_modules WHERE slug = 'intro-to-cybersecurity'), 'What is Cybersecurity?', 'what-is-cybersecurity', 1, 'article', 'Cybersecurity is the practice of protecting systems, networks, and programs from digital attacks...', 15),
((SELECT id FROM public.course_modules WHERE slug = 'intro-to-cybersecurity'), 'CIA Triad', 'cia-triad', 2, 'video', 'Understanding Confidentiality, Integrity, and Availability...', 20),
((SELECT id FROM public.course_modules WHERE slug = 'threat-landscape'), 'Common Attack Vectors', 'common-attack-vectors', 1, 'article', 'Exploring the most common ways attackers compromise systems...', 25);
