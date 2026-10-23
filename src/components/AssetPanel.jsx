import AssetGraphic from "./AssetGraphic";
import ASSETS, { ASSET_CATEGORIES } from "../data/assets";
import "./AssetPanel.css";

function AssetPanel({ onAddAsset, isFull, colors }) {
    const style = {
        "--cert-primary": colors.primary,
        "--cert-secondary": colors.secondary
    };

    const sections = ASSET_CATEGORIES.map((category) => {
        const items = ASSETS.filter((asset) => asset.category === category).map((asset) => (
            <li key={asset.id}>
                <button
                    type="button"
                    className="asset-item"
                    onClick={() => onAddAsset(asset.id)}
                    disabled={isFull}
                    aria-label={`Add ${asset.label}`}
                >
                    <span className="asset-thumb" aria-hidden="true">
                        <AssetGraphic assetId={asset.id} className="asset-thumb-graphic" colors={colors} />
                    </span>
                    <span className="asset-name">{asset.label}</span>
                </button>
            </li>
        ));

        return (
            <section key={category}>
                <h3 className="asset-category">{category}</h3>
                <ul className="asset-grid">{items}</ul>
            </section>
        );
    });

    return (
        <div className="template-list asset-list" style={style}>
            <p className="asset-hint">
                {isFull ? "Element limit reached." : "Click an asset to add it to the certificate."}
            </p>
            {sections}
        </div>
    );
}

export default AssetPanel;