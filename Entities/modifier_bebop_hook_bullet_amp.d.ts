// AUTO-GENERATED - do not edit.
/**
 * What Bebop's Hook leaves on an enemy it caught, from its first upgrade: his bullets and melee
 * hits on that enemy deal the hook's `BulletAmp` percent more. Its spirit hits do not.
 */
declare class modifier_bebop_hook_bullet_amp extends CasterAmpModifier {
	public GetAmplification(attacker: Entity, type: EDamageType): number
}
