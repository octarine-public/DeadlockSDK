// AUTO-GENERATED - do not edit.
/** Dresses heroes, NPCs and whatever else stands on a map in other models than the game's. */
interface CModels {
	/** Whether the host can dress anyone. */
	get IsAvailable(): boolean
	/**
	 * Has everyone whose own model is `model` wear `worn` once it is loaded, or their own again
	 * when `worn` is `undefined`. `Entity.ModelName` and the bones keep naming the game's model.
	 * The override goes when the scripts reload; `false` on a host that cannot set one.
	 * @example
	 * ModelsSDK.SetOverride(pawn.ModelName, "my-mod/hero.vmdl")
	 */
	SetOverride(model: string, worn: Nullable<string>): boolean
}
/** The models worn in place of the game's own. */
declare const ModelsSDK: CModels
