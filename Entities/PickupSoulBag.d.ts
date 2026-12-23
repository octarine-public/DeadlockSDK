// AUTO-GENERATED - do not edit.
/** A soul bag lying in the world, a purse of souls a heavy melee takes. */
declare class PickupSoulBag extends Entity {
	/** The bag's data from `misc.vdata`, by subclass id; `MiscStore.empty` until it arrives. */
	public MiscStore: MiscStore
	/** Whether the bag lies there to be taken; false once a hero took it or its time ran out. */
	public readonly IsActive: boolean
	/** The souls the bag pays whoever takes it. */
	public readonly Souls: number
}
