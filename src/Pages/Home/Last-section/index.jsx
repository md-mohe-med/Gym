import { useState, useEffect } from "react";
import "./index.css"
import { getPricing } from '../../../API-call';

function Footer(){
    const [pricing, setPricing] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadPricing();
    }, []);

    const loadPricing = async () => {
        try {
            const data = await getPricing();
            setPricing(data.data || data);
        } catch (err) {
            console.error('Error loading pricing:', err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="Footer loading">Loading pricing...</div>;

    return (
        <>
            <div id="pricing" className="Footer">
                <h1>PRICING</h1>
                <div className="pricing-cards">
                    {pricing.map((plan, index) => (
                        <div key={index} className={`card-${index + 1}`}>
                            <h3>{plan.name}</h3>
                            <div className="price">${plan.price}</div>
                            <div className="period">{plan.period}</div>
                            <ul>
                                {plan.features.map((feature, featureIndex) => (
                                    <li key={featureIndex}>{feature}</li>
                                ))}
                            </ul>
                            <button>GET STARTED</button>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}

export default Footer;