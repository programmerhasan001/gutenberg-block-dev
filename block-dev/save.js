/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import { useBlockProps } from "@wordpress/block-editor";

/**
 * The save function defines the way in which the different attributes should
 * be combined into the final markup, which is then serialized by the block
 * editor into `post_content`.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#save
 *
 * @return {Element} Element to render.
 */
export default function save({ attributes }) {
	const { name, phone, address, nameColor } = attributes;
	console.log(nameColor, "name");
	return (
		<div {...useBlockProps.save()}>
			<div className="card-content">
				<h2 style={{ color: nameColor }}>{name}</h2>
				<p>{phone}</p>
				<p>{address}</p>
			</div>
		</div>
	);
}
