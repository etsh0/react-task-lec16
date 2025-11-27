import React from 'react'
import Card from './Card';

export function App() {
  const Products = [
  {
    id: 1,
    title: "Wireless Headphones",
    description: "High-quality over-ear wireless headphones with noise cancellation.",
    price: 149.99,
    rating: 4.7,
    category: "Audio",
    categoryById: 101,
    image: "https://img.freepik.com/free-photo/headphones-displayed-against-dark-background_157027-4466.jpg?t=st=1763693781~exp=1763697381~hmac=6d83136e64e53dd47ee101cf42a3e97bade93686b99bdf8b8d096bf252baa22b&w=1480",
    discount: 0,
    tags: ["wireless", "headphones", "audio", "bluetooth"]
  },
  {
    id: 2,
    title: "Smart Watch Series 7",
    description: "Advanced smartwatch with health tracking and 24/7 heart monitoring.",
    price: 399.99,
    rating: 4.8,
    category: "Wearables",
    categoryById: 102,
    image: "https://img.freepik.com/free-psd/smartwatch-with-yellow-strap-displaying-time-health-metrics_23-2151977330.jpg?t=st=1763694055~exp=1763697655~hmac=38744a992b96da17ad83be4cdc669c56cdf25f0739d9f7e8344d263a9008b5c2&w=1480",
    discount: 5,
    tags: ["smartwatch", "wearable", "fitness", "health"]
  },
  {
    id: 3,
    title: "4K Ultra HD TV",
    description: "Large 55-inch Smart TV with vibrant colors and HDR support.",
    price: 699.99,
    rating: 3.6,
    category: "TV",
    categoryById: 103,
    image: "https://img.freepik.com/free-psd/modern-tv-screen-isolated_23-2151430324.jpg?t=st=1763694129~exp=1763697729~hmac=777af4bba8552a5a82b9fdb3d670d5b9647e859a872a697e0b837927f2f1ae33&w=1480",
    discount: 15,
    tags: ["tv", "4k", "smart", "entertainment"]
  },
  {
    id: 4,
    title: "Bluetooth Speaker",
    description: "Portable speaker with deep bass and long-lasting battery.",
    price: 79.99,
    rating: 2.5,
    category: "Audio",
    categoryById: 101,
    image: "https://img.freepik.com/premium-photo/lviv-ukraine-september-8-2023-jbl-flip-6-black-portable-bluetooth-speaker-water-river-bank_713163-6449.jpg?w=1480",
    discount: 0,
    tags: ["speaker", "portable", "audio", "bluetooth"]
  },
  {
    id: 5,
    title: "Gaming Mouse RGB",
    description: "High-precision gaming mouse with customizable RGB lighting.",
    price: 59.99,
    rating: 2,
    category: "Accessories",
    categoryById: 104,
    image: "https://img.freepik.com/premium-photo/highquality-black-gaming-mouse-positioned-elegantly-soft-lavender-background_1354831-4898.jpg?w=1480",
    discount: 0,
    tags: ["gaming", "mouse", "rgb", "accessory"]
  },
  {
    id: 6,
    title: "Mechanical Keyboard",
    description: "RGB mechanical keyboard with hot-swappable switches.",
    price: 99.99,
    rating: 4.7,
    category: "Accessories",
    categoryById: 104,
    image: "https://img.freepik.com/free-photo/blue-keyboard-with-bright-lights_23-2149680218.jpg?t=st=1763694331~exp=1763697931~hmac=39d26152bea936ab01aa0250de624d140398e0506091b393007342547d619405&w=1480",
    discount: 10,
    tags: ["keyboard", "mechanical", "rgb", "gaming"]
  },
  {
    id: 7,
    title: "Laptop Pro 14",
    description: "High-performance laptop with powerful CPU suitable for work & gaming.",
    price: 1299.99,
    rating: 3.8,
    category: "Computers",
    categoryById: 105,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
    discount: 7,
    tags: ["laptop", "computer", "performance", "work"]
  },
  {
    id: 8,
    title: "Portable SSD 1TB",
    description: "Fast 1TB SSD drive with USB-C support for quick data transfer.",
    price: 129.99,
    rating: 4.7,
    category: "Storage",
    categoryById: 106,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3",
    discount: 0,
    tags: ["ssd", "storage", "portable", "usb-c"]
  },
  {
    id: 9,
    title: "Drone Camera Pro",
    description: "Professional drone with 4K camera and 3-axis stabilization.",
    price: 599.99,
    rating: 4.9,
    category: "Cameras",
    categoryById: 107,
    image: "https://images.unsplash.com/photo-1508614589041-895b88991e3e",
    discount: 13,
    tags: ["drone", "camera", "4k", "flying"]
  },
  {
    id: 10,
    title: "Action Camera 8K",
    description: "Waterproof action camera ideal for sports and adventures.",
    price: 299.99,
    rating: 2.6,
    category: "Cameras",
    categoryById: 107,
    image: "https://img.freepik.com/premium-photo/action-camera-log-forest_137416-1391.jpg?w=1480",
    discount: 0,
    tags: ["action", "camera", "sports", "4k"]
  },
  {
    id: 11,
    title: "Smart Home Hub",
    description: "Control your smart home devices with voice commands.",
    price: 129.99,
    rating: 4.4,
    category: "Smart Home",
    categoryById: 108,
    image: "https://img.freepik.com/free-photo/rendering-smart-home-device_23-2151039361.jpg?t=st=1763694498~exp=1763698098~hmac=520ebe16635c05ce9534a2774a935286a735c4a9a3df6dd7cfa8403ad6e92b0b&w=1480",
    discount: 6,
    tags: ["smart home", "hub", "iot", "voice control"]
  },
  {
    id: 12,
    title: "VR Headset",
    description: "Immersive VR headset for gaming and 3D experiences.",
    price: 499.99,
    rating: 4.7,
    category: "Gaming",
    categoryById: 109,
    image: "https://img.freepik.com/free-photo/vr-glasses-gaming_23-2151138417.jpg?t=st=1763694561~exp=1763698161~hmac=a4adc05368675a09864635563632592339ebb545c5329651441a85e38e2d0473&w=1480",
    discount: 15,
    tags: ["vr", "gaming", "virtual reality", "3d"]
  },
  {
    id: 13,
    title: "Graphics Card RTX",
    description: "High-end graphics card for gaming and 3D rendering.",
    price: 899.99,
    rating: 4.9,
    category: "Computers",
    categoryById: 105,
    image: "https://img.freepik.com/free-psd/technology-youtube-cover-template-design_23-2149544385.jpg?t=st=1763695123~exp=1763698723~hmac=f492838b20005bfac5eb687d94cc84e17e67af7b58f1493784dcb8ebb6491adb&w=1480",
    discount: 0,
    tags: ["gpu", "graphics", "gaming", "rtx"]
  },
  {
    id: 14,
    title: "Wireless Charger",
    description: "Fast wireless charging pad compatible with all devices.",
    price: 25.99,
    rating: 4.3,
    category: "Accessories",
    categoryById: 104,
    image: "https://img.freepik.com/premium-photo/wireless-charger-sleek-surface-with-sunlight-casting-shadows-modern-setup_906809-31785.jpg?w=1480",
    discount: 20,
    tags: ["charger", "wireless", "accessory", "fast charge"]
  },
  {
    id: 15,
    title: "Smart LED Bulb",
    description: "Color-changing smart bulb controllable from your phone.",
    price: 14.99,
    rating: 4.4,
    category: "Smart Home",
    categoryById: 108,
    image: "https://img.freepik.com/free-vector/smart-led-lightbulb_1284-14399.jpg?t=st=1763695024~exp=1763698624~hmac=cf1721d585676af226ba495941e4e85ee6ca7c9f17c2065f9a73eb497c25cd52&w=1480",
    discount: 0,
    tags: ["smart bulb", "led", "iot", "lighting"]
  },
  {
    id: 16,
    title: "Noise Cancelling Earbuds",
    description: "Compact earbuds with premium active noise cancellation.",
    price: 119.99,
    rating: 4.5,
    category: "Audio",
    categoryById: 101,
    image: "https://img.freepik.com/premium-photo/high-angle-view-toy-table_1048944-30699196.jpg?w=1480",
    discount: 0,
    tags: ["earbuds", "noise cancelling", "audio", "wireless"]
  },
  {
    id: 17,
    title: "Smartphone Max 12",
    description: "Flagship smartphone with ultra-fast performance and top camera.",
    price: 999.99,
    rating: 4.8,
    category: "Mobiles",
    categoryById: 110,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    discount: 5,
    tags: ["smartphone", "mobile", "camera", "flagship"]
  },
  {
    id: 18,
    title: "Tablet Pro 11",
    description: "Lightweight tablet with large display and fast processor.",
    price: 699.99,
    rating: 4.7,
    category: "Mobiles",
    categoryById: 110,
    image: "https://img.freepik.com/premium-vector/realistic-tablet-pc-vector-illustration-trendy-thin-frame-design-with-front-back-side-view_174496-642.jpg?w=1480",
    discount: 7,
    tags: ["tablet", "mobile", "screen", "performance"]
  },
  {
    id: 19,
    title: "Smart Security Camera",
    description: "Wireless indoor security cam with motion detection and night vision.",
    price: 89.99,
    rating: 4.5,
    category: "Smart Home",
    categoryById: 108,
    image: "https://img.freepik.com/free-photo/view-round-modern-webcam-with-copy-space_23-2150808003.jpg?t=st=1763695323~exp=1763698923~hmac=67f6ca6b64a7ea4ae6eedb53e8b19a1ba9d60d62d31c574c76abb8d716b2b3f3&w=1480",
    discount: 12,
    tags: ["security", "camera", "smart", "home"]
  },
  {
    id: 20,
    title: "Portable Power Bank 20,000mAh",
    description: "High-capacity power bank with fast charging & dual USB ports.",
    price: 39.99,
    rating: 4.6,
    category: "Accessories",
    categoryById: 104,
    image: "https://img.freepik.com/premium-photo/slim-portable-power-bank-with-solar-charging-capab_1022456-314545.jpg?w=1480",
    discount: 0,
    tags: ["power bank", "battery", "portable", "charging"]
  }
];
  return (
    <div>
          <h1 className='text-5xl font-medium flex items-center justify-center pt-8'>Render Cards Task</h1>
          <div className="shop-container-items mx-auto p-8 grid xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6 mt-10">
            {Products.map(product => <Card title= {product.title} description= {product.description} price={product.price} rating={product.rating} category={product.category} image={product.image} />)}
          </div>
    </div>
  )
}
