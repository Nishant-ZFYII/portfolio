import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Plain } from '@/components/home/page';

export default function NotFound() {
  return (
    <Plain k="404" h="This page does not exist" lede="The link may be old. All projects are on the front page.">
      <div className="hm-two">
        <Link className="hm-btn" data-fill="" href="/">
          Back to the front page
          <ArrowRight size={18} />
        </Link>
      </div>
    </Plain>
  );
}
