from sqlalchemy.orm import Session

from app.models import Category, Coupon, Product, Review, User
from app.security import hash_password

CATEGORIES_DATA = [
    {
        "name": "Gold Jewellery",
        "slug": "gold-jewellery",
        "description": "22K BIS Hallmarked heritage and contemporary gold ornaments crafted by master karigars.",
        "image_url": "/assets/cat-gold.svg",
        "display_order": 1,
    },
    {
        "name": "Silver Jewellery",
        "slug": "silver-jewellery",
        "description": "925 Sterling silver and oxidised artisanal pieces with timeless tribal & temple motifs.",
        "image_url": "/assets/cat-silver.svg",
        "display_order": 2,
    },
    {
        "name": "Diamond Jewellery",
        "slug": "diamond-jewellery",
        "description": "IGI certified natural diamonds set in 18K rose, yellow, and white gold.",
        "image_url": "/assets/cat-diamond.svg",
        "display_order": 3,
    },
    {
        "name": "Bridal Jewellery",
        "slug": "bridal-jewellery",
        "description": "Royal Kundan, Polki, and Jadau bridal sets curated for your wedding grandeur.",
        "image_url": "/assets/cat-bridal.svg",
        "display_order": 4,
    },
    {
        "name": "Earrings",
        "slug": "earrings",
        "description": "Traditional jhumkas, chandbalis, temple drops, and everyday diamond studs.",
        "image_url": "/assets/cat-earrings.svg",
        "display_order": 5,
    },
    {
        "name": "Necklaces",
        "slug": "necklaces",
        "description": "Regal chokers, rani haars, kasu malas, and modern mangalsutras.",
        "image_url": "/assets/cat-necklaces.svg",
        "display_order": 6,
    },
    {
        "name": "Bangles",
        "slug": "bangles",
        "description": "Hand-engraved gold kadas, meenakari kangan, and bridal chooda sets.",
        "image_url": "/assets/cat-bangles.svg",
        "display_order": 7,
    },
    {
        "name": "Rings",
        "slug": "rings",
        "description": "Solitaire engagement rings, navratna rings, and statement cocktail bands.",
        "image_url": "/assets/cat-rings.svg",
        "display_order": 8,
    },
]

PRODUCTS_DATA = [
    # Bridal Jewellery
    {
        "category_slug": "bridal-jewellery",
        "name": "Rani Aarya Royal Kundan Bridal Set",
        "slug": "rani-aarya-royal-kundan-bridal-set",
        "description": "Handcrafted Rajasthani Kundan choker paired with a layered rani haar, matching chandbalis, and maang tikka finished with freshwater pearls and meenakari backing.",
        "price": 124999.00,
        "original_price": 145000.00,
        "material": "Kundan",
        "purity": "22K Gold Plated Jadau",
        "weight_grams": 168.5,
        "stock": 6,
        "image_url": "/assets/prod-bridal-kundan.svg",
        "is_featured": True,
    },
    {
        "category_slug": "bridal-jewellery",
        "name": "Maharani Padmavati Polki Choker Suite",
        "slug": "maharani-padmavati-polki-choker-suite",
        "description": "Uncut Bikaneri Polki diamonds framed in 22K gold with emerald bead drops and intricate back meenakari artistry.",
        "price": 285000.00,
        "original_price": 315000.00,
        "material": "Polki",
        "purity": "22K BIS Hallmark",
        "weight_grams": 112.0,
        "stock": 3,
        "image_url": "/assets/prod-polki-suite.svg",
        "is_featured": True,
    },
    {
        "category_slug": "bridal-jewellery",
        "name": "Lakshmi Temple Kemp Bridal Haram",
        "slug": "lakshmi-temple-kemp-bridal-haram",
        "description": "South Indian Nakshi temple bridal haram featuring Goddess Lakshmi motifs and ruby-red Kemp stones.",
        "price": 189500.00,
        "original_price": 210000.00,
        "material": "Gold",
        "purity": "22K (916) Hallmark",
        "weight_grams": 64.2,
        "stock": 4,
        "image_url": "/assets/prod-temple-haram.svg",
        "is_featured": False,
    },
    # Gold Jewellery
    {
        "category_slug": "gold-jewellery",
        "name": "Swarna Kasu Mala Heritage Gold Necklace",
        "slug": "swarna-kasu-mala-heritage-gold-necklace",
        "description": "Classic South Indian coin necklace crafted in 22K pure gold with antique matte finish and adjustable silk dori.",
        "price": 148000.00,
        "original_price": 162000.00,
        "material": "Gold",
        "purity": "22K (916) Hallmark",
        "weight_grams": 38.4,
        "stock": 5,
        "image_url": "/assets/prod-kasu-mala.svg",
        "is_featured": True,
    },
    {
        "category_slug": "gold-jewellery",
        "name": "Noor Filigree 22K Gold Mangalsutra",
        "slug": "noor-filigree-22k-gold-mangalsutra",
        "description": "Modern-traditional mangalsutra with twin black-bead strands and an ornate filigree gold pendant.",
        "price": 62500.00,
        "original_price": 69000.00,
        "material": "Gold",
        "purity": "22K (916) Hallmark",
        "weight_grams": 14.8,
        "stock": 12,
        "image_url": "/assets/prod-mangalsutra.svg",
        "is_featured": False,
    },
    {
        "category_slug": "gold-jewellery",
        "name": "Mayura Peacock Gold Pendant & Chain",
        "slug": "mayura-peacock-gold-pendant-chain",
        "description": "Delicate dancing peacock motif pendant suspended on a 20-inch box gold chain.",
        "price": 54900.00,
        "original_price": 60500.00,
        "material": "Gold",
        "purity": "22K (916) Hallmark",
        "weight_grams": 12.2,
        "stock": 9,
        "image_url": "/assets/prod-peacock-pendant.svg",
        "is_featured": False,
    },
    # Silver Jewellery
    {
        "category_slug": "silver-jewellery",
        "name": "Jaipur Oxidised Silver Ghungroo Jhumka",
        "slug": "jaipur-oxidised-silver-ghungroo-jhumka",
        "description": "Artisanal 925 sterling silver oxidised jhumkas adorned with hand-strung ghungroo bells and floral filigree.",
        "price": 3499.00,
        "original_price": 4299.00,
        "material": "Silver",
        "purity": "925 Sterling Silver",
        "weight_grams": 28.0,
        "stock": 25,
        "image_url": "/assets/prod-oxidised-jhumka.svg",
        "is_featured": True,
    },
    {
        "category_slug": "silver-jewellery",
        "name": "Banjara Tribal Oxidised Hasli Choker",
        "slug": "banjara-tribal-oxidised-hasli-choker",
        "description": "Bold statement silver hasli collar etched with traditional Rajasthani geometric motifs.",
        "price": 6899.00,
        "original_price": 7999.00,
        "material": "Silver",
        "purity": "925 Sterling Silver",
        "weight_grams": 74.5,
        "stock": 14,
        "image_url": "/assets/prod-silver-hasli.svg",
        "is_featured": False,
    },
    {
        "category_slug": "silver-jewellery",
        "name": "Shubh Payal Bridal Silver Anklets (Pair)",
        "slug": "shubh-payal-bridal-silver-anklets",
        "description": "Pure 925 silver bridal anklets with delicate chime bells and meenakari clasp.",
        "price": 5499.00,
        "original_price": 6499.00,
        "material": "Silver",
        "purity": "925 Sterling Silver",
        "weight_grams": 56.0,
        "stock": 18,
        "image_url": "/assets/prod-silver-payal.svg",
        "is_featured": False,
    },
    # Diamond Jewellery
    {
        "category_slug": "diamond-jewellery",
        "name": "Aanya IGI Solitaire Diamond Ring",
        "slug": "aanya-igi-solitaire-diamond-ring",
        "description": "0.75 ct EF-VVS1 IGI-certified round brilliant diamond set in a 18K rose gold cathedral mount.",
        "price": 94500.00,
        "original_price": 108000.00,
        "material": "Diamond",
        "purity": "18K Gold & EF-VVS1",
        "weight_grams": 4.2,
        "stock": 7,
        "image_url": "/assets/prod-diamond-ring.svg",
        "is_featured": True,
    },
    {
        "category_slug": "diamond-jewellery",
        "name": "Zoya Floral Diamond Necklace Set",
        "slug": "zoya-floral-diamond-necklace-set",
        "description": "Graceful vine-inspired 18K white & yellow gold necklace studded with 3.20 ct natural diamonds and matching drops.",
        "price": 215000.00,
        "original_price": 240000.00,
        "material": "Diamond",
        "purity": "18K Gold & VVS-VS",
        "weight_grams": 26.5,
        "stock": 4,
        "image_url": "/assets/prod-diamond-necklace.svg",
        "is_featured": True,
    },
    {
        "category_slug": "diamond-jewellery",
        "name": "Tara Illusion Diamond Stud Earrings",
        "slug": "tara-illusion-diamond-stud-earrings",
        "description": "Everyday luxury 18K gold diamond studs with seven-stone floral illusion setting.",
        "price": 38900.00,
        "original_price": 44000.00,
        "material": "Diamond",
        "purity": "18K Gold & VVS",
        "weight_grams": 3.1,
        "stock": 15,
        "image_url": "/assets/prod-diamond-studs.svg",
        "is_featured": False,
    },
    # Earrings
    {
        "category_slug": "earrings",
        "name": "Chandni Pearl & Kundan Chandbalis",
        "slug": "chandni-pearl-kundan-chandbalis",
        "description": "Crescent moon chandbalis inlaid with hand-cut Kundan stones and cascading pearl clusters.",
        "price": 18500.00,
        "original_price": 22000.00,
        "material": "Kundan",
        "purity": "22K Gold Plated",
        "weight_grams": 32.0,
        "stock": 16,
        "image_url": "/assets/prod-chandbali.svg",
        "is_featured": True,
    },
    {
        "category_slug": "earrings",
        "name": "Kaveri 22K Gold Temple Jhumkas",
        "slug": "kaveri-22k-gold-temple-jhumkas",
        "description": "Bell-shaped gold jhumkas with intricate granulation work and ruby cabochon accents.",
        "price": 76500.00,
        "original_price": 84000.00,
        "material": "Gold",
        "purity": "22K (916) Hallmark",
        "weight_grams": 16.4,
        "stock": 8,
        "image_url": "/assets/prod-gold-jhumka.svg",
        "is_featured": False,
    },
    # Necklaces
    {
        "category_slug": "necklaces",
        "name": "Devika Antique Gold Lakshmi Choker",
        "slug": "devika-antique-gold-lakshmi-choker",
        "description": "Regal antique-finish gold choker featuring embossed floral medallions and pearl fringe.",
        "price": 134000.00,
        "original_price": 148000.00,
        "material": "Gold",
        "purity": "22K (916) Hallmark",
        "weight_grams": 31.0,
        "stock": 5,
        "image_url": "/assets/prod-gold-choker.svg",
        "is_featured": True,
    },
    {
        "category_slug": "necklaces",
        "name": "Meera Meenakari Pearl Mala",
        "slug": "meera-meenakari-pearl-mala",
        "description": "Multi-strand Hyderabad pearl mala anchored by a hand-painted Jaipur meenakari pendant.",
        "price": 14900.00,
        "original_price": 17500.00,
        "material": "Kundan",
        "purity": "22K Gold Vermeil",
        "weight_grams": 48.0,
        "stock": 19,
        "image_url": "/assets/prod-pearl-mala.svg",
        "is_featured": False,
    },
    # Bangles
    {
        "category_slug": "bangles",
        "name": "Rajwadi 22K Gold Nakshi Kada (Set of 2)",
        "slug": "rajwadi-22k-gold-nakshi-kada",
        "description": "Pair of heritage screw-clasp gold kadas carved with peacock and lotus motifs.",
        "price": 168000.00,
        "original_price": 182000.00,
        "material": "Gold",
        "purity": "22K (916) Hallmark",
        "weight_grams": 36.8,
        "stock": 6,
        "image_url": "/assets/prod-gold-kada.svg",
        "is_featured": True,
    },
    {
        "category_slug": "bangles",
        "name": "Suhagan Kundan & Meenakari Bangles (Set of 4)",
        "slug": "suhagan-kundan-meenakari-bangles",
        "description": "Vibrant burgundy and emerald meenakari bangles studded with sparkling Kundan.",
        "price": 11200.00,
        "original_price": 13500.00,
        "material": "Kundan",
        "purity": "22K Gold Plated",
        "weight_grams": 62.0,
        "stock": 20,
        "image_url": "/assets/prod-kundan-bangles.svg",
        "is_featured": False,
    },
    # Rings
    {
        "category_slug": "rings",
        "name": "Nizam Royal Polki & Emerald Ring",
        "slug": "nizam-royal-polki-emerald-ring",
        "description": "Adjustable cocktail ring featuring an uncut Polki centrepiece encircled by Zambian emeralds.",
        "price": 46500.00,
        "original_price": 52000.00,
        "material": "Polki",
        "purity": "22K Gold",
        "weight_grams": 9.6,
        "stock": 9,
        "image_url": "/assets/prod-polki-ring.svg",
        "is_featured": False,
    },
    {
        "category_slug": "rings",
        "name": "Navratna Heritage 22K Gold Ring",
        "slug": "navratna-heritage-22k-gold-ring",
        "description": "Traditional nine-gemstone auspicious ring set in solid 22K yellow gold.",
        "price": 34900.00,
        "original_price": 39500.00,
        "material": "Gold",
        "purity": "22K (916) Hallmark",
        "weight_grams": 7.4,
        "stock": 11,
        "image_url": "/assets/prod-navratna-ring.svg",
        "is_featured": False,
    },
]


def seed_database(db: Session) -> None:
    """Populate initial users, categories, products, coupons, and sample reviews if empty."""
    # Users
    admin = db.query(User).filter(User.email == "admin@jewelkart.in").first()
    if not admin:
        admin = User(
            full_name="Karuna Admin",
            email="admin@jewelkart.in",
            phone="+91 9876543210",
            password_hash=hash_password("Admin@123"),
            role="admin",
        )
        db.add(admin)

    customer = db.query(User).filter(User.email == "ananya@jewelkart.in").first()
    if not customer:
        customer = User(
            full_name="Ananya Sharma",
            email="ananya@jewelkart.in",
            phone="+91 9811223344",
            password_hash=hash_password("Customer@123"),
            role="customer",
        )
        db.add(customer)
    db.flush()

    # Categories
    cat_map: dict[str, Category] = {}
    for cdata in CATEGORIES_DATA:
        existing = db.query(Category).filter(Category.slug == cdata["slug"]).first()
        if not existing:
            existing = Category(**cdata)
            db.add(existing)
            db.flush()
        cat_map[cdata["slug"]] = existing

    # Coupons
    for code, pct, flat, min_amt in [
        ("FESTIVE10", 10.0, 0.0, 5000.0),
        ("BRIDAL15", 15.0, 0.0, 25000.0),
        ("WELCOME500", 0.0, 500.0, 2000.0),
    ]:
        if not db.query(Coupon).filter(Coupon.code == code).first():
            db.add(
                Coupon(
                    code=code,
                    discount_percent=pct,
                    flat_discount=flat,
                    min_order_amount=min_amt,
                    is_active=True,
                )
            )

    # Products
    if db.query(Product).count() == 0:
        for idx, pdata in enumerate(PRODUCTS_DATA):
            cat = cat_map[pdata["category_slug"]]
            prod = Product(
                category_id=cat.id,
                name=pdata["name"],
                slug=pdata["slug"],
                description=pdata["description"],
                price=pdata["price"],
                original_price=pdata["original_price"],
                material=pdata["material"],
                purity=pdata["purity"],
                weight_grams=pdata["weight_grams"],
                stock=pdata["stock"],
                image_url=pdata["image_url"],
                gallery_urls=[pdata["image_url"]],
                is_featured=pdata["is_featured"],
                rating=4.9 if idx % 2 == 0 else 4.7,
                review_count=1,
            )
            db.add(prod)
            db.flush()

            db.add(
                Review(
                    product_id=prod.id,
                    user_id=customer.id,
                    author_name=customer.full_name,
                    rating=5,
                    comment="Exquisite craftsmanship and royal packaging. Looks even more stunning in person!",
                )
            )

    db.commit()
