// AUTO-GENERATED - do not edit.
/** Dresses the heroes in other models than their own. */
interface CHeroModels {
	/** Whether the host can dress the heroes. */
	get IsAvailable(): boolean
	/**
	 * Has every hero whose own model is `model` wear `worn` once it is loaded, or its own again
	 * when `worn` is `undefined`. `Entity.ModelName` and the bones keep naming the hero's own
	 * model. The override goes when the scripts reload; `false` on a host that cannot set one.
	 * @example
	 * HeroModelsSDK.SetOverride(pawn.ModelName, "my-mod/hero.vmdl")
	 */
	SetOverride(model: string, worn: Nullable<string>): boolean
}
/** The models the heroes wear in place of their own. */
declare const HeroModelsSDK: CHeroModels
