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

export namespace RefrigerantSupply {
  export type PropertyKeys =
    | 'costUsd'
    | 'createdAt'
    | 'deliveredAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'orderedAt'
    | 'quantity'
    | 'refrigerantType'
    | 'serviceCallId'
    | 'supplyOrderId'
    | 'supplyStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly supplyOrders: $SingleLinkAccessor<ServiceCall>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CostUsd'
     */
    readonly costUsd: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeliveredAt'
     */
    readonly deliveredAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'OrderedAt'
     */
    readonly orderedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Quantity'
     */
    readonly quantity: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RefrigerantType'
     */
    readonly refrigerantType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ServiceCallId'
     */
    readonly serviceCallId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SupplyOrderId'
     */
    readonly supplyOrderId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SupplyStatus'
     */
    readonly supplyStatus: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RefrigerantSupply, RefrigerantSupply.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RefrigerantSupply.Props = keyof RefrigerantSupply.Props,
  > = $Osdk.Instance<RefrigerantSupply, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RefrigerantSupply.Props = keyof RefrigerantSupply.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RefrigerantSupply extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RefrigerantSupply';
  primaryKeyApiName: 'supplyOrderId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RefrigerantSupply.ObjectSet;
    props: RefrigerantSupply.Props;
    linksType: RefrigerantSupply.Links;
    strictProps: RefrigerantSupply.StrictProps;
    requiredProps: 'supplyOrderId';
    apiName: 'RefrigerantSupply';
    description: 'A supply coordination record for refrigerant cylinders, filters, and consumable parts needed to complete a service call.';
    displayName: 'Refrigerant Supply Order';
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
      supplyOrders: $ObjectMetadata.Link<ServiceCall, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'supplyOrderId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CostUsd'
       */
      costUsd: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeliveredAt'
       */
      deliveredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'OrderedAt'
       */
      orderedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Quantity'
       */
      quantity: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RefrigerantType'
       */
      refrigerantType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ServiceCallId'
       */
      serviceCallId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SupplyOrderId'
       */
      supplyOrderId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SupplyStatus'
       */
      supplyStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.RefrigerantSupply';
    status: 'ACTIVE';
    titleProperty: 'supplyOrderId';
    type: 'object';
    visibility: undefined;
  };
}

export const RefrigerantSupply = {
  type: 'object',
  apiName: 'RefrigerantSupply',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'supplyOrderId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RefrigerantSupply',
  },
} satisfies RefrigerantSupply & { internalDoNotUseMetadata: { rid: string } } as RefrigerantSupply;
