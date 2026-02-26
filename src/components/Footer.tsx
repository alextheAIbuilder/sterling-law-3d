export default function Footer() {
  return (
    <footer className="bg-sterling-dark border-t border-sterling-gold/10 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-heading text-lg text-sterling-gold mb-4">Sterling & Associates</h3>
            <p className="text-sm text-gray-500">Trusted legal counsel since 1987.</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-sterling-cream mb-3">Practice Areas</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>Corporate Law</li>
              <li>Litigation</li>
              <li>Real Estate</li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-sterling-cream mb-3">Office</h4>
            <p className="text-sm text-gray-500">100 Legal Plaza, Suite 2400<br/>New York, NY 10005</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-sterling-cream mb-3">Contact</h4>
            <p className="text-sm text-gray-500">(212) 555-0190<br/>info@sterlinglaw.com</p>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-white/5 text-center text-xs text-gray-600">
          © 2025 Sterling & Associates. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
