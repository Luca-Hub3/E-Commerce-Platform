export default function CookiePolicyPage() {
  return (
    <div className="min-h-screen">
      <div className="bg-muted/50 py-12 border-b">
        <div className="container">
          <h1 className="text-4xl font-bold mb-4">Cookie Policy</h1>
          <p className="text-muted-foreground">Last updated: January 2025</p>
        </div>
      </div>

      <div className="container py-12">
        <div className="max-w-3xl mx-auto prose prose-slate dark:prose-invert">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">What Are Cookies?</h2>
            <p className="text-muted-foreground mb-4">
              Cookies are small text files that are placed on your device when you visit our website. They help us
              provide you with a better experience by remembering your preferences and understanding how you use our
              site.
            </p>
            <p className="text-muted-foreground">
              Most web browsers automatically accept cookies, but you can modify your browser settings to decline
              cookies if you prefer.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Types of Cookies We Use</h2>

            <h3 className="text-xl font-semibold mb-3">Essential Cookies</h3>
            <p className="text-muted-foreground mb-4">
              These cookies are necessary for the website to function properly. They enable basic features like page
              navigation, access to secure areas, and shopping cart functionality.
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
              <li>Session management</li>
              <li>Security and authentication</li>
              <li>Shopping cart persistence</li>
            </ul>

            <h3 className="text-xl font-semibold mb-3">Performance Cookies</h3>
            <p className="text-muted-foreground mb-4">
              These cookies collect information about how visitors use our website, such as which pages are visited most
              often. This data helps us improve the website's performance.
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
              <li>Page load times</li>
              <li>Error tracking</li>
              <li>Usage statistics</li>
            </ul>

            <h3 className="text-xl font-semibold mb-3">Functionality Cookies</h3>
            <p className="text-muted-foreground mb-4">
              These cookies allow the website to remember choices you make and provide enhanced features.
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
              <li>Language preferences</li>
              <li>Region selection</li>
              <li>Theme preferences (light/dark mode)</li>
            </ul>

            <h3 className="text-xl font-semibold mb-3">Marketing Cookies</h3>
            <p className="text-muted-foreground mb-4">
              These cookies track your browsing habits to deliver advertising more relevant to you and your interests.
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Personalized advertisements</li>
              <li>Retargeting campaigns</li>
              <li>Social media integration</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Third-Party Cookies</h2>
            <p className="text-muted-foreground mb-4">
              We may use third-party services that set cookies on our website for various purposes:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>
                <strong>Analytics:</strong> Google Analytics to understand website usage
              </li>
              <li>
                <strong>Advertising:</strong> Advertising networks to show relevant ads
              </li>
              <li>
                <strong>Social Media:</strong> Social media platforms for sharing features
              </li>
              <li>
                <strong>Payment Processing:</strong> Payment providers for secure transactions
              </li>
            </ul>
            <p className="text-muted-foreground mt-4">
              These third parties have their own privacy policies and cookie policies that govern their use of cookies.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">How Long Do Cookies Last?</h2>
            <p className="text-muted-foreground mb-4">Cookies can be either session cookies or persistent cookies:</p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>
                <strong>Session Cookies:</strong> Temporary cookies that are deleted when you close your browser
              </li>
              <li>
                <strong>Persistent Cookies:</strong> Remain on your device for a set period or until you delete them
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Managing Cookies</h2>
            <p className="text-muted-foreground mb-4">You have several options for managing cookies:</p>

            <h3 className="text-xl font-semibold mb-3">Browser Settings</h3>
            <p className="text-muted-foreground mb-4">Most browsers allow you to:</p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
              <li>View what cookies are stored and delete them individually</li>
              <li>Block third-party cookies</li>
              <li>Block cookies from specific sites</li>
              <li>Block all cookies</li>
              <li>Delete all cookies when you close your browser</li>
            </ul>

            <h3 className="text-xl font-semibold mb-3">Browser-Specific Instructions</h3>
            <p className="text-muted-foreground mb-4">To manage cookies in your browser:</p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>
                <strong>Chrome:</strong> Settings → Privacy and security → Cookies
              </li>
              <li>
                <strong>Firefox:</strong> Settings → Privacy & Security → Cookies and Site Data
              </li>
              <li>
                <strong>Safari:</strong> Preferences → Privacy → Manage Website Data
              </li>
              <li>
                <strong>Edge:</strong> Settings → Cookies and site permissions
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Impact of Disabling Cookies</h2>
            <p className="text-muted-foreground mb-4">
              If you choose to disable cookies, some features of our website may not function properly:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>You may not be able to add items to your shopping cart</li>
              <li>Your preferences won't be saved</li>
              <li>You may need to log in repeatedly</li>
              <li>Some personalized features may be unavailable</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Do Not Track</h2>
            <p className="text-muted-foreground">
              Some browsers have a "Do Not Track" feature that signals to websites that you don't want to be tracked.
              Currently, there is no industry standard for responding to Do Not Track signals, but we respect your
              privacy choices and limit data collection where possible.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Updates to This Policy</h2>
            <p className="text-muted-foreground">
              We may update this Cookie Policy from time to time to reflect changes in technology or legal requirements.
              Please review this page periodically for updates.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
            <p className="text-muted-foreground mb-4">
              If you have questions about our use of cookies, please contact us at:
            </p>
            <div className="text-muted-foreground">
              <p>Email: privacy@techstore-demo.com</p>
              <p>Phone: +1 (555) 123-4567</p>
              <p>Address: 123 Tech Street, San Francisco, CA 94105</p>
            </div>
          </section>

          <div className="mt-12 p-4 bg-muted/50 rounded-lg">
            <p className="text-sm text-muted-foreground text-center">
              This is a demo cookie policy for a portfolio project. This is not a real e-commerce website.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
