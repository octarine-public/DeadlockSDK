// AUTO-GENERATED - do not edit.
/**
 * An item that sends something out of its owner's eye along its aim, a cone {@link Radius} long
 * and {@link HalfAngle} wide to every side: `Catches` says whether a unit stands in it.
 */
declare abstract class ConeItem extends AreaItem {
	/** How many degrees off its owner's aim the cone opens. */
	public abstract get HalfAngle(): number
	/** The cone reaches as far as it is long. */
	public get Reach(): number
	/** Whether any part of `unit` stands in the cone if the item is used now. */
	public Catches(unit: Entity): boolean
}
