import { Usa, Uk, France, Japan, UsaIm, UkIm, JapanIm, FranceIm } from '../assets/index'

export const destinationData = [
  {
    id: "1",
    name: "United State",
    price: "$4.50",
    Icon: Usa,
    image: UsaIm
  },
  {
    id: "2",
    name: "United Kingdom",
    price: "$4.00",
    Icon: Uk,
    image: UkIm
  },
  {
    id: "3",
    name: "Japan",
    price: "$5.00",
    Icon: Japan,
    image: JapanIm
  },
  {
    id: "4",
    name: "France",
    price: "$3.50",
    Icon: France,
    image: FranceIm
  },
];

// Help Center
import type { HelpCategory } from '../components/HelpCenter/HelpCategory';
import type { PopularTopic } from '../components/HelpCenter/PopularTopic';
import ArrowsSwap from '../components/icon/ArrowsSwap';
import Done from '../components/icon/Done';
import Download from '../components/icon/Download';
import Global from '../components/icon/Global';
import Phone from '../components/icon/Phone';
import Wifi from '../components/icon/Wifi';

export const popularTopics: PopularTopic[] = [
  {
    id: "iphone-esim",
    title: "How to install your Envilon eSIM on iPhone?",
    summary: "Complete step-by-step guide for iOS devices",
    points: [
      <>After completing the payment, you'll be redirected to the order details page. Just tap <strong>'Install'</strong> to finish setting up your <strong>eSIM</strong>. Scan the QR code provided in your email after purchase</>,
      <>To activate your eSIM, tap <strong>"Allow"</strong> when prompted this will securely share your device’s EID with the network provider.</>,
      <>After tapping <strong>Install</strong>, the eSIM may take a couple of minutes to activate stay on the screen and be patient.</>,
      <><strong>Disable any other mobile plans</strong>, If your iPhone lists existing physical‑SIM or eSIM plans, toggle them <strong>Off</strong> so the Envilon eSIM can be activated smoothly without any conflicts.</>,
      <>Once the installer confirms setup is complete, tap <strong>Done</strong> to move to the next stage.</>,
      <><strong>Set Envilon as your default line for Mobile Data</strong> If you have more than one SIM, choose Mobile Data (the Envilon eSIM) as your Default Line when prompted, then tap Continue.</>,
      <><strong>Choose how iMessage & FaceTime should use data</strong> Select <strong>Turn On</strong> if you want to use Envilon for calls and messages, or <strong>Don’t</strong> Use if you want to keep using your other plan, then tap <strong>Continue</strong>.</>,
      <>On the next screen, select <strong>Mobile Data</strong> (Envilon) as your primary plan for voice and tap <strong>Continue</strong>. Only shows if multiple lines exist.</>,
      <><strong>Decide “Allow Mobile Data Switching”</strong> <strong>On</strong>: Your iPhone will switch between lines if Envilon’s signal is weak. <strong>Off</strong>: It will stay on Envilon only. Make your choice and hit <strong>Continue</strong>. Again, it only appears with multiple SIMs.</>,
      <>Go to <strong>Settings → Cellular → Mobile Services</strong>, then tap on the eSIM profile labeled <strong>Travel</strong>. To make it easier to identify later, select <strong>Mobile Plan Label</strong>, choose <strong>Custom Label</strong>, and enter Envilon <strong>SIM</strong> as the name. Finally, toggle <strong>Turn on This Line</strong> to activate your Envilon eSIM and enable mobile service on your iPhone.</>,
      <><strong>Enable Data Roaming</strong>, Scroll down and switch <strong>Data Roaming to On</strong>. Your Envilon SIM is now fully active and ready to use internationally.</>,
    ],
    cta: "View iPhone setup guide",
    featured: true,
  },
  {
    id: "android-activation",
    title: "How to activate Envilon eSIM on Android",
    summary: "Setup guide for Samsung, Pixel, and other Android devices",
    points: [
      <><strong>Open your phone’s Settings</strong>, Unlock your Android device and open the <strong>Settings</strong> app from your home screen or app drawer.Tap + Add Mobile Plan or Add eSIM</>,
      <><strong>Navigate to Network Settings</strong>, In the Settings menu, scroll down and tap on <strong>Network & Internet</strong>. This section manages your mobile, Wi-Fi, and other network connections.</>,
      <>Open <strong>SIM Options</strong>, Inside the <strong>Network & Internet</strong> menu, tap on <strong>SIMs</strong> or <strong>SIM Card Manager</strong>, depending on your phone model. Here, you’ll see details about your current SIM cards</>,
      <><strong>Tap on Add SIM</strong>, Look for the <strong>Add SIM</strong> option and tap on it to start adding a new SIM. Your phone will now guide you through setting up a new eSIM.</>,
      <><strong>Select Set up eSIM</strong>, On the next screen, tap on <strong>Set up eSIM</strong>. This tells your phone that you want to install a digital SIM instead of inserting a physical one.</>,
      <><strong>Scan the QR Code from Envilon</strong>, When prompted, use your phone’s camera to scan the <strong>QR code</strong> you received from Envilon after completing your purchase. This code contains the details needed to download your eSIM.</>,
      <>Download <strong>and Activate Your eSIM</strong>, After scanning the QR code, your phone will download the Envilon eSIM profile. Wait for the download to complete, then follow the on-screen prompts to activate it</>,
      <><strong>Complete the Setup</strong>, Once the eSIM is activated, your phone may ask you to set the eSIM as your default line for mobile data or calls. Choose your preferences and tap Done.</>,
      <><strong>If the "Set up eSIM" option doesn’t appear:</strong> After tapping <strong>Add SIM</strong>, if your phone doesn’t automatically show the <strong>Set up eSIM</strong> screen, tap on <strong>Need help?</strong></>,
    ],
    note: "This will provide additional instructions or give you the option to manually enter the activation details shared by Envilon, helping you continue the eSIM installation process smoothly.",
    cta: "See Android activation steps",
  },
  {
    id: "device-compatibility",
    title: "Is my device compatible with eSIM?",
    summary: "Check if your phone supports eSIM technology",
    points: [
      <>To check if your device is compatible with eSIM, dial <strong>*#06#</strong> on your phone. If your device is eSIM-compatible, it will display an <strong>EID</strong> a unique identification number for eSIMs.</>,
      <>iPhone XR and later</>,
      <>Google Pixel 3 and newer</>,
      <>Samsung Galaxy S20, S21, S22, S23, S24, Z Flip, and Z Fold series</>,
      <>Huawei P40 Pro, Mate 40 Pro (select markets)</>,
      <>Motorola Razr 5G, Edge+</>,
      <>Many iPads and Surface tablets, Your phone must be unlocked (not tied to a carrier) to use 	eSIm.</>,
    ],
    link: "Check our full Device Compatibility list for more.",
    cta: "Explore compatibility list",
  },
  {
    id: "payment-methods",
    title: "What payment methods do you accept?",
    summary: "Available payment options for purchasing eSIM plans",
    points: [
      <>We accept major credit and debit cards, plus Pay-stack, PayPal, Apple Pay, and Google Pay in supported regions.</>,
      <>Business customers can enable invoicing and automated receipts from the billing dashboard.</>,
      <>Your payment details are stored securely with full PCI compliance and encryption.</>,
    ],
    note: "All transactions are encrypted and secured.",
    cta: "Review payment options",
  },
  {
    id: "extend-plan",
    title: "Can I top up or extend a plan?",
    summary: "Ways to keep your data active while traveling",
    points: [
      <>Log in to your Envilon account and open the Plan Manager from the Profile page.</>,
      <>
        Click on <strong>My SIM Plans</strong>, then select <strong>Details</strong>. From there,
        choose your desired country from the drop-down, pick the top-up pack you need, and complete
        the purchase to expand your plan.
      </>,
      <>Topping up does not automatically renew your previous plan; you must purchase manually.</>,
      <>
        Need help? Visit our <strong>Plans & Top-Ups</strong> section or contact support.
      </>,
    ],
    cta: "Manage your data plan",
  },
];

export const helpCategories: HelpCategory[] = [
  {
    id: "getting-started",
    title: "Getting Started",
    description: "Set up Envilon in just a few steps",
    items: [
      {
        id: "What-is-an-eSIM",
        question: "What is an eSIM?",
        answer: (
          <>
            <p>
              An eSIM (embedded SIM) is a digital SIM built into your	device. It allows you to activate a mobile data plan without	needing a physical SIM card.
            </p>
            <p>
              With Envilon, you can scan a QR code and get connected 	instantly no shipping, n swapping, and no roaming	surprises.
            </p>
          </>
        ),
      },
      {
        id: "How-do-I-purchase-a-plan",
        question: "How do I purchase a plan?",
        answer: (
          <>
            <ol>
              <li>
                Pick your travel destination from global coverage list
              </li>
              <li>
                Make sure your device supports eSIM
              </li>
              <li>
                Choose plan according to data/validity needs
              </li>
              <li>
                pay securely via Stripe, Razorpay, PayPal.
              </li>
              <li>
                Instantly delivered via email or dashboard
              </li>
              <li>
                6.Scan and activate on your device before or during travel.
              </li>
            </ol>
          </>
        ),
      },
      {
        id: "How-do-I-install-my-eSIM",
        question: "How do I install my eSIM?",
        answer: (
          <>
            <p>
              <strong>For iOS:</strong>
            </p>
            <p>
              <strong>Method 1: QR Code Installation (Recommended)</strong>
            </p>
            <ol>
              <li>
                Settings → Cellular → Add Cellular Plan
              </li>
              <li>
                Select Add eSIM
              </li>
              <li>
                Tap <strong>Use QR Code</strong> and scan the eSIM QR code received via email or your account.
              </li>
              <li>
                Follow on-screen steps to activate
              </li>
              <ol>
                <li>
                  Label your eSIM (e.g., "Travel eSIM")
                </li>
                <li>
                  Set as default Network for Data.
                </li>
              </ol>
              <li>
                Once you're at your destination, <strong>turn on Data Roaming</strong> to start using your plan.
              </li>
            </ol>

            <p>
              <strong>Method 2: Manual Installation</strong>
            </p>
            <p>
              <strong>If you’re unable to scan the QR code:</strong>
            </p>
            <ol>
              <li>
                Go to Settings → Mobile Data → Add eSIM
              </li>
              <li>
                Tap <strong>Enter Details Manually.</strong>
              </li>
              <li>
                Enter the <strong>SM-DP+ Address</strong> and <strong>Activation Code</strong> provided by Envilon.
              </li>
              <li>
                Save and activate the eSIM.
              </li>
              <li>
                Make sure <strong>Data Roaming is enabled</strong> when you travel.
              </li>
            </ol>

            <p>
              <strong>Android:</strong>
            </p>
            <p>
              <strong>Method 1: Manual Installation</strong>
            </p>
            <ol>
              <li>
                Go to Settings → Network & Internet → SIMs or Mobile Network.
              </li>
              <li>
                Tap + <strong>Add eSIM</strong> or <strong>Download a SIM instead.</strong>
              </li>
              <li>
                Scan the QR code provided by Envilon after purchase.
              </li>
              <li>
                Follow the setup instructions and set it as your preferred data SIM.
              </li>
              <li>
                Enable <strong>Data Roaming</strong> upon arrival at your destination.
              </li>
            </ol>

            <p>
              <strong>Method 2: Manual Installation</strong>
            </p>
            <p>
              <strong>If QR scan is unavailable:</strong>
            </p>
            <ol>
              <li>
                Navigate to Settings → Network & Internet → Mobile Network → Add eSIM
              </li>
              <li>
                Select <strong>Enter activation details manually.</strong>
              </li>
              <li>
                Input the <strong>SM-DP+ Address</strong> and <strong>Activation Code</strong> provided in your Envilon confirmation.
              </li>
              <li>
                Confirm and activate the profile.
              </li>
              <li>
                Don’t forget to turn on <strong>Data Roaming</strong> when traveling.
              </li>
            </ol>

          </>
        ),
      }
    ],
  },
  {
    id: "devices-compatibility",
    title: "Devices compatibility",
    description: "Find the right setup for your device",
    items: [
      {
        id: "Is-my-phone-compatible-with-Envilon-eSIM",
        question: "Is my phone compatible with Envilon eSIM?",
        answer: (
          <>
            <p>
              Yes, if you’re using a recent iPhone, Pixel, Samsung Galaxy,	or another flagship smartphone, it’s likely eSIM-ready. Check our Full Compatibility List for supported models. Your phone must be unlocked (not carrier-locked) t use 	Envilon.
            </p>
          </>
        ),
      },
      {
        id: "How-to-check-if-your-device-is-unlocked",
        question: "How to check if your device is unlocked",
        answer: (
          <>
            <p>
              <strong>For iPhone:</strong>
            </p>
            <ul>
              <li>
                Go to<strong>Settings → Cellular → About</strong>
              </li>
              <li>
                Scroll down to <strong>Carrier Lock</strong>
              </li>
              <ol>
                <li>
                  If it says <strong> “No SIM restrictions”</strong>, your iPhone is <strong>unlocked</strong>
                </li>
                <li>
                  If it shows a carrier name or says <strong>“SIM locked”</strong>, your iPhone is <strong>locked.</strong>
                </li>
              </ol>
            </ul>

            <p>
              <strong>For Android:</strong>
            </p>
            <ul>
              <li>
                Go to <strong>Settings → Connections → Mobile Networks → Network Operators</strong>.
              </li>
              <li>
                Turn off <strong>Automatic</strong> and wait for your phone to search for networks
              </li>
              <li>
                If it shows <strong>multiple networks</strong>, your phone is likely <strong>unlocked</strong>.
              </li>
              <li>
                If it gives an error or shows only one network, it may be <strong>locked</strong>.
              </li>
            </ul>
          </>
        ),
      },
      {
        id: "Can-I-use-eSIM-and-my-physical-SIM-together",
        question: "Can I use eSIM and my physical SIM together?",
        answer: (
          <>
            <p>
              Yes! You can use both a physical SIM and an eSIM on the 	same device, as long as your phone supports dual SIM 	functionality.
            </p>
          </>
        ),
      },
      {
        id: "Can-I-have-two-eSIMs-on-an-iPhone-14",
        question: "Can I have two eSIMs on an iPhone 14?",
        answer: (
          <>
            <p>
              You can install any number of eSIMs in a single handset. But only One eSIM can be active at a time. You can turn off one eSIM and enable the other one.
            </p>
          </>
        ),
      }
    ],
  },
  {
    id: "activation-usage",
    title: "Activation and usage",
    description: "Activate your plan and stay connected",
    items: [
      {
        id: "How-do-I-activate-my-Envilon-eSIM",
        question: "How do I activate my Envilon eSIM?",
        answer: (
          <>
            <p>
              <strong>For IOS Devices:</strong>
            </p>
            <ul>
              <li>
                After purchasing, go to the <strong>Order Details</strong> page and tap <strong>Install.</strong>
              </li>
              <li>
                When prompted, tap <strong>Allow</strong> to share your device’s <strong>EID</strong> with the network.
              </li>
              <li>
                Follow the on-screen instructions to add the eSIM to your device.
              </li>
              <li>
                Go to<strong>Settings → Cellular</strong> and check if your eSIM appears.
              </li>
              <li>
                Turn on <strong>Allow</strong> and enable <strong>Data Roaming.</strong>
              </li>
              <li>
                If you have multiple SIMs, set Envilon as your default line for data.
              </li>
            </ul>

            <p>
              <strong>For Android Devices:</strong>
            </p>
            <ul>
              <li>
                Open <strong>Settings → then select</strong>.
              </li>
              <li>
                Tap <strong>Add SIM</strong>, then select <strong>Set up eSIM.</strong>
              </li>
              <li>
                Scan the <strong>QR code</strong> provided by Envilon after your purchase.
              </li>
              <li>
                Follow the prompts to complete installation.
              </li>
              <li>
                If the setup screen doesn’t appear, tap <strong>Need Help?</strong> for manual setup.
              </li>
              <li>
                Enable <strong>Mobile Data</strong> and <strong>Data Roaming</strong> once the eSIM is active.
              </li>
            </ul>
          </>
        ),
      },
      {
        id: "Can-I-switch-between-multiple-eSIMs",
        question: "Can I switch between multiple eSIMs?",
        answer: (
          <>
            <p>
              Yes, you can easily <strong>switch between multiple eSIMs</strong> on 	your phone if it supports eSIM functionality. Most modern 	devices allow you to store more than one eSIM, but <strong>only 	one can be active at a time.</strong>
            </p>
          </>
        ),
      },
      {
        id: "How-do-I-remove-or-delete-my-eSIM",
        question: "How do I remove or delete my eSIM?",
        answer: (
          <>
            <p>
              You can delete the eSIM on both iOS and Android using the 	following steps:
            </p>
            <p>
              <strong>iPhone:</strong>
            </p>
            <p>
              Go to Settings → Mobile Services → Select eSIM → Tap 	Delete eSIM
            </p>
            <p>
              <strong>Android:</strong>
            </p>
            <p>
              Navigate to Mobile Network → Select the eSIM → Choose Erase SIM.
            </p>
          </>
        ),
      },
      {
        id: "How-to-set-up-a-hotspot-with-Envilon-eSIM",
        question: "How to set up a hotspot with Envilon eSIM?",
        answer: (
          <>
            <p>
              Yes, you can use your eSIM to share internet via 	hotspot/tethering, as long as it is supported by your 	device 	and data plan.
            </p>
            <p>
              <strong>To enable hotspot:</strong>
            </p>
            <p>
              <strong>iPhone:</strong>
            </p>
            <p>
              Go to Settings → Personal Hotspot → Toggle <strong>Allow Others to Join</strong> Set a password if prompted
            </p>
            <p>
              <strong>On Android:</strong>
            </p>
            <p>
              Go to Settings → Network & Internet → Hotspot & Tethering Enable <strong>Wi-Fi hotspot</strong> and customize name/password as needed.
            </p>
          </>
        ),
      },
      {
        id: "Can-I-reinstall-an-eSIM",
        question: "Can I reinstall an eSIM",
        answer: (
          <>
            <p>
              Yes, you can uninstall and install the same eSIM for upto 5 times on same device only.
            </p>
            <p>
              After 5 times, the eSIM will be invalid.
            </p>
          </>
        ),
      },
      {
        id: "If-you-accidentally-deleted-your-eSIM-or-switched-to-a-new-phone",
        question: "If you accidentally deleted your eSIM or switched to a new phone",
        answer: (
          <>
            <p>
              If you accidentally delete the eSIM, you can install it again using the same QR Code or manual installation. (Only up-to 5 times)
            </p>
            <p>
              If you change your handset, for iPhone you can transfer the eSIM to the new iPhone.
            </p>
          </>
        ),
      },
      {
        id: "Can-I-access-all-apps-and-websites-with-my-eSIM-mobile-data",
        question: "Can I access all apps and websites with my eSIM mobile data?",
        answer: (
          <>
            <p>
              Yes, you can access <strong>all standard apps and websites</strong> using mobile data—just like with any regular SIM
            </p>
          </>
        ),
      },
      {
        id: "Should-I-delete-the-eSIM-on-my-old-phone-before-install-on-my-new-phone",
        question: "Should I delete the eSIM on my old phone before install on my new phone",
        answer: (
          <>
            <p>
              You can only transfer from one device to the	other	device on IOS.
            </p>
          </>
        ),
      }
    ],
  },
  {
    id: "plans-payment",
    title: "Plans & Payment",
    description: "Billing, invoices, and subscriptions",
    items: [
      {
        id: "What-plans-are-available",
        question: "What plans are available?",
        answer: (
          <>
            <p>
              Envilon offers prepaid data-only eSIM plans by country, region, and global coverage.
            </p>
            <p>
              Each plan includes:
            </p>
            <ul>
              <li>
                A set data allowance ( e.g,. 5GB)
              </li>
              <li>
                A fixed validity period (e.g., 15 days)
              </li>
              <li>
                No contracts, no auto-renewals
              </li>
            </ul>
          </>
        ),
      },
      {
        id: "What-payment-methods-do-we-accept",
        question: "What payment methods do we accept?",
        answer: (
          <>
            <ul>
              <li>
                Visa, Mastercard, American Express
              </li>
              <li>
                PayPal
              </li>
              <li>
                Apple Pay / Google Pay (where supported)
              </li>
              <li>
                Envilon gift codes ( coming soon)
              </li>
            </ul>
            <p>
              All payments are securely processed.
            </p>
          </>
        ),
      },
      {
        id: "Can-I-renew-or-top-up-my-plan",
        question: "Can I renew or top up my plan?",
        answer: (
          <>
            <p>
              Yes! Simply purchase the same plan again it will extend your data or reset your validity period depending on the 	type of plan.
            </p>
          </>
        ),
      },
      {
        id: "Can-I-check-my-Envilon-eSIM-balance",
        question: "Can I check my Envilon eSIM balance?",
        answer: (
          <>
            <p>
              Yes! After activating your eSIM, you’ll receive a 	confirmation email with your plan details.
            </p>
            <p>
              To check your remaining data, visit the “My Account” 	section on our website (or app when launched). You’ll see:
            </p>
            <ul>
              <li>
                Remaining data
              </li>
              <li>
                Plan expiration data
              </li>
              <li>
                Active device
              </li>
            </ul>
          </>
        ),
      },
      {
        id: "When-can-I-activate-my-data-plan",
        question: "When can I activate my data plan?",
        answer: (
          <>
            <p>
              Your eSIM plan can be activated immediately after installation. You can install it in advance and choose when to enable it in your device settings.
            </p>
          </>
        ),
      },
      {
        id: "",
        question: "How long does an eSIM take to activate?",
        answer: (
          <>
            <p>
              Activation typically takes under 2 minutes after scanning the QR code and enabling mobile data.
            </p>
            <p>
              If your device doesn’t connect immediately, try:
            </p>
            <ul>
              <li>
                Turning airplane mode ON and OFF
              </li>
              <li>
                Restarting your phone
              </li>
              <li>
                Making sure Envilon is selected as the active data SIM
              </li>
            </ul>
          </>
        ),
      },
      {
        id: "When-does-my-eSIM-data-package-start",
        question: "When does my eSIM data package start?",
        answer: (
          <>
            <p>
              Your plan starts when the eSIM connects to a local network, 	not when you purchase or scan it.
            </p>
            <p>
              You can buy and install in advance your validity period won’t begin until the first connection is made.
            </p>
          </>
        ),
      },
      {
        id: "How-can-I-check-my-current-Envilon-data-usage",
        question: "How can I check my current Envilon data usage?",
        answer: (
          <>
            <p>
              You can check your usage in phone’s settings:
            </p>
            <p>
              <strong>iOS:</strong>
            </p>
            <p>
              Settings → Cellular → Enilon line → Data Usage
            </p>
            <p>
              <strong>Android:</strong>
            </p>
            <p>
              Settings → Network & Internet → SIMs → Envilon → Data Usage
            </p>
            <p>
              <strong>Tracking is handled by your device, so usage is always 	visible without needing a separate app.</strong>
            </p>
          </>
        ),
      },
      {
        id: "When-does-my-eSIM-data-package-expire",
        question: "When does my eSIM data package expire?",
        answer: (
          <>
            <p>
              Your package expires after the number of days defined in your plan, starting from the moment of first activation ( network connection).
            </p>
            <p>
              For example:
            </p>
            <ul>
              <li>
                A 15-day plan begins when your eSIM first connects and ends 15 calendar days later.
              </li>
            </ul>
          </>
        ),
      },
      {
        id: "What-happens-when-I-run-out-of-data-on-my-eSIM",
        question: "What happens when I run out of data on my eSIM?",
        answer: (
          <>
            <p>
              Once your data runs out:
            </p>
            <ul>
              <li>
                You’ll no longer be able to access the internet using Envilon
              </li>
              <li>
                You’ll need to purchase a top-up or new plan to continue using mobile data
              </li>
            </ul>
            <p>
              <strong>We do not auto-renew or charge overage fees.</strong>
            </p>
          </>
        ),
      },
      {
        id: "What-happens-to-unused-data-after-the-validity-period",
        question: "What happens to unused data after the validity period?",
        answer: (
          <>
            <p>
              Any remaining data will expire once the plan’s validity period ends.
            </p>
            <p>
              We currently do not roll over unused data between plans <strong>You can choose shorter or smaller plans if you expect light usage.</strong>
            </p>
          </>
        ),
      },
      {
        id: "How-do-I-change-my-billing-location-at-checkout",
        question: "How do I change my billing location at checkout?",
        answer: (
          <>
            <p>
              By default, we calculate taxes and availability based on your billing country. To change your fiscal region:
            </p>
            <ol>
              <li>
                Go to checkout
              </li>
              <li>
                Select or update the billing country / region field
              </li>
              <li>
                3.Price and taxes will adjust automatically
              </li>
            </ol>
            <p>
              If you’re having issues, contact support to assist with invoicing.
            </p>
          </>
        ),
      },
      {
        id: "How-can-I-get-invoice-for-my-purchase",
        question: "How can I get invoice for my purchase?",
        answer: (
          <>
            <p>
              Invoices are automatically sent via email after successful payment.
            </p>
            <p>
              If you need a PDF invoice or reissue, contact us at{" "}
              <a
                href="mailto:billing@envilon.com"
                className="text-teal-600 hover:underline"
              >
                billing@envilon.com
              </a>{" "}
              with your order number.
            </p>
            <p>
              <strong>We can provide VAT invoices for businesses upon request.</strong>
            </p>
          </>
        ),
      },
      {
        id: "What-is-Envilon’s-refund-policy",
        question: "What is Envilon’s refund policy?",
        answer: (
          <>
            <p>
              What offer refund only if the eSIM has not been installed or 	activated.
            </p>
            <p>
              Once the eSIM has been scanned, used, or connected, we 	cannot process a refund due to carrier restrictions.
            </p>
            <p>
              <strong>If you believe you’re eligible for a refund, contact us within 	7 days of purchase with your order number and issue 	details.</strong>
            </p>
          </>
        ),
      }
    ],
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting",
    description: "Fix connectivity and activation issues",
    items: [
      {
        id: "How-to-transfer-envilon-esim-from-one-device",
        question: "How to transfer envilon esim from one device:",
        answer: (
          <>
            <p>
              If you <strong>change your handset</strong>, for iPhone you can transfer the eSIM to the new iPhone.
            </p>
            <p className="mt-2">
              <strong>To move your eSIM to a new phone:</strong>
            </p>
            <p>Do not delete the eSIM until the transfer is complete.</p>
          </>
        ),
      },
      {
        id: "How-do-i-reinstall-the-envilon-app-on-my-device",
        question: "How do i reinstall the envilon app on my device?",
        answer: (
          <>
            <p>
              To reinstall the Envilon app:
            </p>
            <ul>
              <li>
                <strong>On iOS:</strong> Go to the App Store → Search "Envilon" → Tap <strong>Reinstall</strong>
              </li>
              <li>
                <strong>On Android:</strong> Open Google Play Store → Search "Envilon" → Tap <strong>Install</strong> Make sure you're signed into the same account used for your original purchase.
              </li>
            </ul>
          </>
        ),
      },
      {
        id: "How-to-turn-off-an-eSIM",
        question: "How to turn off an eSIM:",
        answer: (
          <>
            <p>
              <strong>To temporarily disable your eSIM (without deleting it):</strong>
            </p>
            <ul>
              <li>
                <strong>iPhone:</strong>  Settings → Mobile Data → Select eSIM → Turn Off This Line
              </li>
              <li>
                <strong>Android:</strong> Settings → Network & Internet → SIMs → Toggle Off eSIM Line.
              </li>
            </ul>
          </>
        ),
      },
      {
        id: "How-to-troubleshoot-slow-speed-issue-on-Google-Pixel",
        question: "How to troubleshoot slow speed issues on Google Pixel:",
        answer: (
          <>
            <p>
              <strong>You can follow the below steps for troubleshooting:</strong>
            </p>
            <ul>
              <li>
                <strong>Enable/Disable Airplane Mode</strong> for 10 seconds.
              </li>
              <li>
                On Android: Go to Settings → Network & Internet → Mobile Network → Preferred Network Type → Select <strong>4G</strong> or <strong>5G.</strong>
              </li>
              <li>
                Ensure Data Roaming is <strong>ON</strong>.
              </li>
              <li>
                Restart your phone.
              </li>
              <li>
                Switch to a different location or try turning the hotspot off if it’s active.
              </li>
            </ul>
          </>
        ),
      },
      {
        id: "How-to-transfer-Envilon-eSIM-from-Android-to-another-device",
        question: "How to transfer Envilon eSIM from Android to another device:",
        answer: (
          <>
            <p>
              For iOS and Envilon eSIMs cannot be reused or transferred directly.
            </p>
            <p>
              <strong>To move your eSIM:</strong>
            </p>
            <ul>
              <li>
                Do <strong>not delete</strong> the eSIM before you have a replacement.
              </li>
              <li>
                Contact support to request a <strong>new QR code.</strong>
              </li>
              <li>
                Install the new profile on your new Android device.
              </li>
            </ul>
          </>
        ),
      },
      {
        id: "How-to-troubleshoot-slow-speed-issues-on-Android",
        question: "How to troubleshoot slow speed issues on Android:",
        answer: (
          <>
            <p>
              <strong>You can follow the below steps for troubleshooting,</strong>
            </p>
            <ul>
              <li>
                Check your <strong>signal strength</strong> and move to an open area.
              </li>
              <li>
                Turn <strong>Airplane Mode ON and OFF.</strong>
              </li>
              <li>
                Restart the device.
              </li>
              <li>
                Go to Settings → Mobile Network → Preferred Network and choose <strong>4G/5G</strong>
              </li>
              <li>
                Make sure <strong>Data Roaming is enabled.</strong>
              </li>
              <li>
                Disable VPN if active
              </li>
            </ul>
          </>
        ),
      },
      {
        id: "How-to-troubleshoot-slow-speed-issues-on-iOS",
        question: "How to troubleshoot slow speed issues on iOS:",
        answer: (
          <>
            <p>
              <strong>You can follow the below steps for troubleshooting,</strong>
            </p>
            <ul>
              <li>
                Toggle <strong>Airplane Mode</strong> for 10 seconds.
              </li>
              <li>
                Go to Settings → Mobile Data → Voice & Data and select <strong>4G or 5G.</strong>
              </li>
              <li>
                Restart your device.
              </li>
              <li>
                <strong>On Android:</strong> Open Google Play Store → Search "Envilon" → Tap <strong>Install</strong> Make sure you're signed into the same account used for your original purchase.
              </li>
              <li>
                Ensure <strong>Data Roaming is ON.</strong>
              </li>
              <li>
                Disable any active VPN.
              </li>
              <li>
                Try resetting network settings:
                <span>
                  Settings → General → Transfer or Reset iPhone → Reset → Reset Network Settings
                </span>
              </li>

            </ul>
          </>
        ),
      },
      {
        id: "How-to-fix-Google-Pixel-no-net-issue",
        question: "How to fix Google Pixel no net issue?",
        answer: (
          <>
            <p>
              Make sure your <strong>eSIM is active</strong> and <strong>mobile data is ON</strong>
            </p>
            <p>
              Go to Settings → Mobile Data → Network Operators → Set to <strong>Automatic</strong>
            </p>
            <p>
              Restart your device.
            </p>
            <p>
              Reset Network Settings if needed
            </p>
            <p>
              Confirm Data Roaming is enabled
            </p>
          </>
        ),
      },
      {
        id: "How-to-fix-iOS-no-net-issue",
        question: "How to fix iOS no net issue?",
        answer: (
          <>
            <p>
              Open Settings → Mobile Data and confirm eSIM is <strong>turned on</strong>
            </p>
            <p>
              Ensure <strong>Data Roaming</strong> is enabled
            </p>
            <p>
              Restart your device.
            </p>
            <p>
              If still not working:
            </p>
            <p>
              Settings → General → Reset → Reset Network Settings
            </p>
          </>
        ),
      },
      {
        id: "How-to-fix-Android-no-net-issue",
        question: "How to fix Android no net issue?",
        answer: (
          <>
            <p>
              Go to Settings → Network & Internet → Mobile Network
            </p>
            <p>
              Make sure <strong>Mobile Data</strong> and <strong>Roaming</strong> are ON
            </p>
            <p>
              Restart your device.
            </p>
            <p>
              Reset network settings if issue persists
            </p>
            <p>
              Settings → System → Reset Options → Reset Wi-Fi, mobile & Bluetooth
            </p>
          </>
        ),
      },
      {
        id: "an-error-message-when-installing-an-eSIM",
        question: "I’m experiencing an error message when installing an eSIM:",
        answer: (
          <>
            <p>
              Try again using a stable Wi-Fi connection.
            </p>
            <p>
              If the error continues, <strong>contact support for a replacement eSIM.</strong>
            </p>
          </>
        ),
      },
      {
        id: "my-data-service-stopped-working",
        question: "The eSIM was receiving data service, but my data service stopped working:",
        answer: (
          <>
            <p>
              Try following below steps:
            </p>
            <ul>
              <li>
                Toggle <strong>Airplane Mode ON/OFF</strong>
              </li>
              <li>
                Restart your phone
              </li>
              <li>
                Ensure <strong>Data Roaming is ON</strong>
              </li>
            </ul>
            <p>
              Check if your <strong>plan has expired</strong>
            </p>
            <p>
              If the issue persists, reach out to <strong>Envilon Support</strong> for diagnostics.
            </p>
          </>
        ),
      },
      {
        id: "Internet-connection-does-not-work-Please-check",
        question: "Internet connection does not work Please check:",
        answer: (
          <>
            <p>
              Is your plan <strong>active</strong> and <strong>not expired</strong>?
            </p>
            <p>
              Is <strong>Mobile Data</strong> and <strong>Data Roaming</strong> enabled?
            </p>
            <p>
              Is your <strong>signal strength</strong> sufficient?
            </p>
            <p>
              Try rebooting the device and reinstalling network settings
            </p>
            <p>
              Disable VPN if in use
            </p>
          </>
        ),
      },
      {
        id: "How-to-contact-the-envilon-support-team",
        question: "How to contact the envilon support team:",
        answer: (
          <>
            <p>
              You can contact the support team via
            </p>
            <p>
              <strong>WhatsApp:</strong> +234 907 654 356
            </p>
            <p>
              <strong>Email:</strong> support@envilon.com
            </p>
            <p>
              <strong>Email:</strong> support@envilon.com
            </p>
            <p>
              Scroll to <strong>Contact Us Our Support is available 24/7 to assist with activation, troubleshooting, and more.</strong>
            </p>
          </>
        ),
      },
    ],
  },
];

// Destination
export const activationSteps = [
  {
    title: "Choose Your Plan",
    description:
      "Select your eSIM data plan perfect and plan for your needs",
    icon: Download,
  },
  {
    title: "Install eSIM",
    description:
      "Scan the QR code to install your eSIM plan instantly.",
    icon: Phone,
  },
  {
    title: "Stay Connected",
    description:
      "Browse, message and make calls over high-speed Internet worldwide.",
    icon: Wifi,
  },
];

export const features = [
  {
    title: "Instant Activation",
    description:
      "No waiting. After purchase, your eSIM is activated immediately.",
    icon: Done,
  },
  {
    title: "Local & Global Coverage",
    description:
      "Offenes your eSIM to our official local providers worldwide.",
    icon: Global,
  },
  {
    title: "You only Pay for Data You Use",
    description:
      "No daily charges. Get the right plan to meet your exact needs.",
    icon: Phone,
  },
  {
    title: "Data Only Plans",
    description:
      "eSIMs provide data-only plans to use on your device.",
    icon: ArrowsSwap,
  },
  {
    title: "Device Compatibility",
    description:
      "eSIM compatible with Apple iPhone 13 and newer devices.",
    icon: Phone,
  },
  {
    title: "One-Time Use",
    description:
      "You can only try one eSIM on the device or switch networks.",
    icon: Global,
  },
];

// LANGUAGES CURRENCIES
export type LanguageCode =
  | "en"
  | "da"
  | "fr"
  | "es"
  | "de"
  | "ar"
  | "zh-CN"
  | "zh-TW"
  | "it"
  | "ja"
  | "sv"
  | "no"
  | "ru"
  | "nl"
  | "ko"
  | "yo"
  | "ha"
;

export type CurrencyCode =
  | "EUR"
  | "USD"
  | "GBP"
  | "JPY"
  | "SAR"
  | "AED"
  | "SGD"
  | "CNY"
  | "NGN"
;

export const LANGUAGES: { code: LanguageCode; label: string }[] = [
  { code: "en", label: "English" },
  { code: "da", label: "Danish" },
  { code: "fr", label: "French" },
  { code: "es", label: "Spanish" },
  { code: "de", label: "German" },
  { code: "ar", label: "Arabic" },
  { code: "zh-CN", label: "Simplified Chinese" },
  { code: "zh-TW", label: "Traditional Chinese" },
  { code: "it", label: "Italian" },
  { code: "ja", label: "Japanese" },
  { code: "sv", label: "Swedish" },
  { code: "no", label: "Norwegian" },
  { code: "ru", label: "Russian" },
  { code: "nl", label: "Dutch" },
  { code: "ko", label: "Korean" },
  { code: "yo", label: "Yoruba" },
  { code: "ha", label: "Hausa" },
];

export const CURRENCIES: {
  code: CurrencyCode;
  symbol: string;
  label: string;
  country: string;
}[] = [
  { code: "EUR", symbol: "€", label: "Euro", country: "Europe" },
  { code: "USD", symbol: "$", label: "United States Dollar", country: "USA" },
  { code: "GBP", symbol: "£", label: "British Pound", country: "United Kingdom" },
  { code: "JPY", symbol: "¥", label: "Japanese Yen", country: "Japan" },
  { code: "SAR", symbol: "﷼", label: "Saudi Riyal", country: "Saudi Arabia" },
  { code: "AED", symbol: "د.إ", label: "UAE Dirham", country: "United Arab Emirates" },
  { code: "SGD", symbol: "$", label: "Singapore Dollar", country: "Singapore" },
  { code: "CNY", symbol: "¥", label: "Chinese Renminbi", country: "China" },
  { code: "NGN", symbol: "₦", label: "Nigerian Naira", country: "Nigeria" },
];

export const RTL_LANGS = new Set<LanguageCode>(["ar"]);