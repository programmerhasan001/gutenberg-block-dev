/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-i18n/
 */
import { __ } from "@wordpress/i18n";

/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import {
	useBlockProps,
	InspectorControls,
	PanelColorSettings,
	FontSizePicker,
} from "@wordpress/block-editor";
import { PanelBody, TextControl, SelectControl } from "@wordpress/components";
import { useState } from "@wordpress/element";

/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * Those files can contain any CSS code that gets applied to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */
import "./editor.scss";

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#edit
 *
 * @return {Element} Element to render.
 */
export default function Edit({ attributes, setAttributes }) {
	const { name, phone, address, nameColor, nameFontSize, myDropdownValue } =
		attributes;
	const fontSizeOptions = [
		{ name: "Small", slug: "small", size: 12 },
		{ name: "Normal", slug: "normal", size: 16 },
		{ name: "Large", slug: "large", size: 24 },
		{ name: "Extra-Large", slug: "extra-large", size: 36 },
	];

	const options = [
		{ label: "Option 1", value: "option1" },
		{ label: "Option 2", value: "option2" },
		{ label: "Option 3", value: "option3" },
	];

	return (
		<div {...useBlockProps()}>
			<InspectorControls>
				<PanelBody title="Card Details">
					<TextControl
						label="name"
						value={name}
						onChange={(v) => setAttributes({ name: v })}
					/>
					<TextControl
						label="phone"
						value={phone}
						onChange={(v) => setAttributes({ phone: v })}
					/>
					<TextControl
						label="address"
						value={address}
						onChange={(v) => setAttributes({ address: v })}
					/>
				</PanelBody>
				<PanelBody title="Select Card Styles">
					<SelectControl
						label="Choose an option"
						value={myDropdownValue}
						options={options}
						onChange={(newValue) =>
							setAttributes({ myDropdownValue: newValue })
						}
					/>
				</PanelBody>
				<PanelBody title="Name Field">
					<PanelColorSettings
						title={__("Color", "block-dev")}
						colorSettings={[
							{
								value: nameColor,
								onChange: (value) => setAttributes({ nameColor: value }),
								label: __("Name Color", "block-dev"),
							},
						]}
					/>
					<FontSizePicker
						value={parseInt(nameFontSize)}
						onChange={(value) => setAttributes({ nameFontSize: value })}
						fontSizes={fontSizeOptions}
					/>
				</PanelBody>
			</InspectorControls>
			<div className="card-content">
				<h2 style={{ color: nameColor, fontSize: nameFontSize }}>{name}</h2>
				<p>{phone}</p>
				<p>{address}</p>
			</div>
		</div>
	);
}
