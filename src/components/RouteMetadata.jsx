import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ROUTE_METADATA = {
  '/': {
    title: 'Campus Grid — Digital Solutions Built Around Your Business',
    description: 'Modern web development, custom software, and digital solutions designed around how your business works.'
  },
  '/about': {
    title: 'About Us — Campus Grid',
    description: 'Learn about Campus Grid, our engineering philosophy, working process, and our commitment to building reliable digital tools.'
  },
  '/services': {
    title: 'Digital Services — Campus Grid',
    description: "Explore Campus Grid's digital services: web applications, custom software, mobile apps, UI/UX design, and systems integration."
  },
  '/portfolio': {
    title: 'Portfolio & Case Studies — Campus Grid',
    description: "Selected work, case studies, and demonstration projects showcasing Campus Grid's architectural standards and technical capabilities."
  },
  '/contact': {
    title: 'Contact Us & Project Inquiries — Campus Grid',
    description: 'Discuss your project with Campus Grid. Send a project inquiry or contact us directly to explore how we can help your business.'
  }
};

function updateMetaTag(selector, attribute, value) {
  let element = document.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    const [attrName, attrVal] = selector.replace('meta[', '').replace(']', '').split('=');
    element.setAttribute(attrName, attrVal.replace(/['"]/g, ''));
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, value);
}

export default function RouteMetadata() {
  const location = useLocation();

  useEffect(() => {
    // Normalize path (handle trailing slashes cleanly)
    const normalizedPath = location.pathname === '/' ? '/' : location.pathname.replace(/\/+$/, '');
    const meta = ROUTE_METADATA[normalizedPath] || ROUTE_METADATA['/'];

    // Update document title
    document.title = meta.title;

    // Update standard meta description
    updateMetaTag('meta[name="description"]', 'content', meta.description);

    // Update Open Graph tags
    updateMetaTag('meta[property="og:title"]', 'content', meta.title);
    updateMetaTag('meta[property="og:description"]', 'content', meta.description);

    // Update Twitter Card tags
    updateMetaTag('meta[name="twitter:title"]', 'content', meta.title);
    updateMetaTag('meta[name="twitter:description"]', 'content', meta.description);
  }, [location.pathname]);

  return null;
}
