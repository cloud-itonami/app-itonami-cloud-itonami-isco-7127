import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ServiceCall } from './ServiceCall.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace EquipmentAsset {
  export type PropertyKeys =
    | 'assetId'
    | 'assetType'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'installDate'
    | 'lastServiceDate'
    | 'manufacturer'
    | 'modelNumber'
    | 'reliabilityScore'
    | 'serviceCallId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assetRecord: $SingleLinkAccessor<ServiceCall>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssetId'
     */
    readonly assetId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AssetType'
     */
    readonly assetType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InstallDate'
     */
    readonly installDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastServiceDate'
     */
    readonly lastServiceDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Manufacturer'
     */
    readonly manufacturer: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ModelNumber'
     */
    readonly modelNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReliabilityScore'
     */
    readonly reliabilityScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ServiceCallId'
     */
    readonly serviceCallId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<EquipmentAsset, EquipmentAsset.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EquipmentAsset.Props = keyof EquipmentAsset.Props,
  > = $Osdk.Instance<EquipmentAsset, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EquipmentAsset.Props = keyof EquipmentAsset.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EquipmentAsset extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EquipmentAsset';
  primaryKeyApiName: 'assetId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EquipmentAsset.ObjectSet;
    props: EquipmentAsset.Props;
    linksType: EquipmentAsset.Links;
    strictProps: EquipmentAsset.StrictProps;
    requiredProps: 'assetId';
    apiName: 'EquipmentAsset';
    description: 'An HVAC or refrigeration unit under maintenance tracking, including compressor, condenser, evaporator, and control systems.';
    displayName: 'Equipment Asset';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      assetRecord: $ObjectMetadata.Link<ServiceCall, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'assetId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssetId'
       */
      assetId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AssetType'
       */
      assetType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InstallDate'
       */
      installDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastServiceDate'
       */
      lastServiceDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Manufacturer'
       */
      manufacturer: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ModelNumber'
       */
      modelNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReliabilityScore'
       */
      reliabilityScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ServiceCallId'
       */
      serviceCallId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.EquipmentAsset';
    status: 'ACTIVE';
    titleProperty: 'assetId';
    type: 'object';
    visibility: undefined;
  };
}

export const EquipmentAsset = {
  type: 'object',
  apiName: 'EquipmentAsset',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'assetId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EquipmentAsset',
  },
} satisfies EquipmentAsset & { internalDoNotUseMetadata: { rid: string } } as EquipmentAsset;
