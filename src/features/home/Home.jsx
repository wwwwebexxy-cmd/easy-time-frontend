import "./Home.css";
import "./easyTimeHome.css";
import EasyTimeHero from "./components/EasyTimeHero";
import EasyTimeCategorySection from "./components/EasyTimeCategorySection";
import EasyTimeFamilySection from "./components/EasyTimeFamilySection";
import EasyTimeTrustSection from "./components/EasyTimeTrustSection";
import New_Arrival_Home from "./components/New_Arrival_Home";
import HomepageProductSection from "./components/HomepageProductSection";
import Homepage_Query from "./queries/Homepage_Query";
import ContactUs from "../../components/Contact";

const asArray = (value) => {
    if (Array.isArray(value)) return value;
    if (Array.isArray(value?.results)) return value.results;
    if (Array.isArray(value?.items)) return value.items;
    return [];
};

function Home() {
    const { data: homepageData = {} } = Homepage_Query();

    const categories = asArray(homepageData.categories);
    const heroBanners = asArray(homepageData.hero_banners);
    const newArrivals = homepageData.new_arrivals;
    const trendingNow = homepageData.trending_now;
    const topDeals = homepageData.top_deals;
    const bestSellers = homepageData.best_sellers;
    const justForYou = homepageData.just_for_you;
    const recentlyViewed = homepageData.recently_viewed;

    return (
        <main className="homepage-discovery easytime-home">
            <EasyTimeHero banners={heroBanners} />
            <EasyTimeCategorySection availableCategories={categories} />

            <New_Arrival_Home
                products={newArrivals === undefined ? undefined : asArray(newArrivals)}
                totalCount={newArrivals?.count}
                title="New Arrivals"
                subtitle="Fresh ideas for curtains, blinds and the finishing details."
                showNewBadge
                tone="new"
            />
            <HomepageProductSection title="Trending Now" eyebrow="Popular right now" section={trendingNow} tone="trending" />
            <HomepageProductSection title="Top Deals" eyebrow="Special selections" section={topDeals} tone="deals" />
            <HomepageProductSection title="Best Seller" eyebrow="Customer favourites" section={bestSellers} tone="bestsellers" />
            <HomepageProductSection title="Just For You" eyebrow="Picked for your space" section={justForYou} tone="personal" />

            <EasyTimeFamilySection availableCategories={categories} />
            <EasyTimeTrustSection />
            <HomepageProductSection title="Recently viewed" eyebrow="Pick up where you left off" section={recentlyViewed} tone="recent" />
            <ContactUs />
        </main>
    );
}

export default Home;
