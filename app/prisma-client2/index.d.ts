
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Session
 * 
 */
export type Session = $Result.DefaultSelection<Prisma.$SessionPayload>
/**
 * Model Settings
 * 
 */
export type Settings = $Result.DefaultSelection<Prisma.$SettingsPayload>
/**
 * Model Program
 * 
 */
export type Program = $Result.DefaultSelection<Prisma.$ProgramPayload>
/**
 * Model Customer
 * 
 */
export type Customer = $Result.DefaultSelection<Prisma.$CustomerPayload>
/**
 * Model PointTransaction
 * 
 */
export type PointTransaction = $Result.DefaultSelection<Prisma.$PointTransactionPayload>
/**
 * Model ProgramSetting
 * 
 */
export type ProgramSetting = $Result.DefaultSelection<Prisma.$ProgramSettingPayload>
/**
 * Model VipTier
 * 
 */
export type VipTier = $Result.DefaultSelection<Prisma.$VipTierPayload>
/**
 * Model VipBenefit
 * 
 */
export type VipBenefit = $Result.DefaultSelection<Prisma.$VipBenefitPayload>
/**
 * Model ReferralSetting
 * 
 */
export type ReferralSetting = $Result.DefaultSelection<Prisma.$ReferralSettingPayload>
/**
 * Model Translation
 * 
 */
export type Translation = $Result.DefaultSelection<Prisma.$TranslationPayload>
/**
 * Model CartLoyalty
 * 
 */
export type CartLoyalty = $Result.DefaultSelection<Prisma.$CartLoyaltyPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Sessions
 * const sessions = await prisma.session.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Sessions
   * const sessions = await prisma.session.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.session`: Exposes CRUD operations for the **Session** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Sessions
    * const sessions = await prisma.session.findMany()
    * ```
    */
  get session(): Prisma.SessionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.settings`: Exposes CRUD operations for the **Settings** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Settings
    * const settings = await prisma.settings.findMany()
    * ```
    */
  get settings(): Prisma.SettingsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.program`: Exposes CRUD operations for the **Program** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Programs
    * const programs = await prisma.program.findMany()
    * ```
    */
  get program(): Prisma.ProgramDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.customer`: Exposes CRUD operations for the **Customer** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Customers
    * const customers = await prisma.customer.findMany()
    * ```
    */
  get customer(): Prisma.CustomerDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.pointTransaction`: Exposes CRUD operations for the **PointTransaction** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PointTransactions
    * const pointTransactions = await prisma.pointTransaction.findMany()
    * ```
    */
  get pointTransaction(): Prisma.PointTransactionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.programSetting`: Exposes CRUD operations for the **ProgramSetting** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ProgramSettings
    * const programSettings = await prisma.programSetting.findMany()
    * ```
    */
  get programSetting(): Prisma.ProgramSettingDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.vipTier`: Exposes CRUD operations for the **VipTier** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more VipTiers
    * const vipTiers = await prisma.vipTier.findMany()
    * ```
    */
  get vipTier(): Prisma.VipTierDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.vipBenefit`: Exposes CRUD operations for the **VipBenefit** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more VipBenefits
    * const vipBenefits = await prisma.vipBenefit.findMany()
    * ```
    */
  get vipBenefit(): Prisma.VipBenefitDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.referralSetting`: Exposes CRUD operations for the **ReferralSetting** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ReferralSettings
    * const referralSettings = await prisma.referralSetting.findMany()
    * ```
    */
  get referralSetting(): Prisma.ReferralSettingDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.translation`: Exposes CRUD operations for the **Translation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Translations
    * const translations = await prisma.translation.findMany()
    * ```
    */
  get translation(): Prisma.TranslationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.cartLoyalty`: Exposes CRUD operations for the **CartLoyalty** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CartLoyalties
    * const cartLoyalties = await prisma.cartLoyalty.findMany()
    * ```
    */
  get cartLoyalty(): Prisma.CartLoyaltyDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.19.2
   * Query Engine version: c2990dca591cba766e3b7ef5d9e8a84796e47ab7
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Session: 'Session',
    Settings: 'Settings',
    Program: 'Program',
    Customer: 'Customer',
    PointTransaction: 'PointTransaction',
    ProgramSetting: 'ProgramSetting',
    VipTier: 'VipTier',
    VipBenefit: 'VipBenefit',
    ReferralSetting: 'ReferralSetting',
    Translation: 'Translation',
    CartLoyalty: 'CartLoyalty'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "session" | "settings" | "program" | "customer" | "pointTransaction" | "programSetting" | "vipTier" | "vipBenefit" | "referralSetting" | "translation" | "cartLoyalty"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Session: {
        payload: Prisma.$SessionPayload<ExtArgs>
        fields: Prisma.SessionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SessionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SessionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          findFirst: {
            args: Prisma.SessionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SessionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          findMany: {
            args: Prisma.SessionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>[]
          }
          create: {
            args: Prisma.SessionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          createMany: {
            args: Prisma.SessionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SessionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>[]
          }
          delete: {
            args: Prisma.SessionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          update: {
            args: Prisma.SessionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          deleteMany: {
            args: Prisma.SessionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SessionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SessionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>[]
          }
          upsert: {
            args: Prisma.SessionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionPayload>
          }
          aggregate: {
            args: Prisma.SessionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSession>
          }
          groupBy: {
            args: Prisma.SessionGroupByArgs<ExtArgs>
            result: $Utils.Optional<SessionGroupByOutputType>[]
          }
          count: {
            args: Prisma.SessionCountArgs<ExtArgs>
            result: $Utils.Optional<SessionCountAggregateOutputType> | number
          }
        }
      }
      Settings: {
        payload: Prisma.$SettingsPayload<ExtArgs>
        fields: Prisma.SettingsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SettingsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SettingsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SettingsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SettingsPayload>
          }
          findFirst: {
            args: Prisma.SettingsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SettingsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SettingsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SettingsPayload>
          }
          findMany: {
            args: Prisma.SettingsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SettingsPayload>[]
          }
          create: {
            args: Prisma.SettingsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SettingsPayload>
          }
          createMany: {
            args: Prisma.SettingsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SettingsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SettingsPayload>[]
          }
          delete: {
            args: Prisma.SettingsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SettingsPayload>
          }
          update: {
            args: Prisma.SettingsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SettingsPayload>
          }
          deleteMany: {
            args: Prisma.SettingsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SettingsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SettingsUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SettingsPayload>[]
          }
          upsert: {
            args: Prisma.SettingsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SettingsPayload>
          }
          aggregate: {
            args: Prisma.SettingsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSettings>
          }
          groupBy: {
            args: Prisma.SettingsGroupByArgs<ExtArgs>
            result: $Utils.Optional<SettingsGroupByOutputType>[]
          }
          count: {
            args: Prisma.SettingsCountArgs<ExtArgs>
            result: $Utils.Optional<SettingsCountAggregateOutputType> | number
          }
        }
      }
      Program: {
        payload: Prisma.$ProgramPayload<ExtArgs>
        fields: Prisma.ProgramFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProgramFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProgramFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramPayload>
          }
          findFirst: {
            args: Prisma.ProgramFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProgramFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramPayload>
          }
          findMany: {
            args: Prisma.ProgramFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramPayload>[]
          }
          create: {
            args: Prisma.ProgramCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramPayload>
          }
          createMany: {
            args: Prisma.ProgramCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProgramCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramPayload>[]
          }
          delete: {
            args: Prisma.ProgramDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramPayload>
          }
          update: {
            args: Prisma.ProgramUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramPayload>
          }
          deleteMany: {
            args: Prisma.ProgramDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProgramUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProgramUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramPayload>[]
          }
          upsert: {
            args: Prisma.ProgramUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramPayload>
          }
          aggregate: {
            args: Prisma.ProgramAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProgram>
          }
          groupBy: {
            args: Prisma.ProgramGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProgramGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProgramCountArgs<ExtArgs>
            result: $Utils.Optional<ProgramCountAggregateOutputType> | number
          }
        }
      }
      Customer: {
        payload: Prisma.$CustomerPayload<ExtArgs>
        fields: Prisma.CustomerFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CustomerFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomerPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CustomerFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomerPayload>
          }
          findFirst: {
            args: Prisma.CustomerFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomerPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CustomerFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomerPayload>
          }
          findMany: {
            args: Prisma.CustomerFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomerPayload>[]
          }
          create: {
            args: Prisma.CustomerCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomerPayload>
          }
          createMany: {
            args: Prisma.CustomerCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CustomerCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomerPayload>[]
          }
          delete: {
            args: Prisma.CustomerDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomerPayload>
          }
          update: {
            args: Prisma.CustomerUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomerPayload>
          }
          deleteMany: {
            args: Prisma.CustomerDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CustomerUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CustomerUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomerPayload>[]
          }
          upsert: {
            args: Prisma.CustomerUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CustomerPayload>
          }
          aggregate: {
            args: Prisma.CustomerAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCustomer>
          }
          groupBy: {
            args: Prisma.CustomerGroupByArgs<ExtArgs>
            result: $Utils.Optional<CustomerGroupByOutputType>[]
          }
          count: {
            args: Prisma.CustomerCountArgs<ExtArgs>
            result: $Utils.Optional<CustomerCountAggregateOutputType> | number
          }
        }
      }
      PointTransaction: {
        payload: Prisma.$PointTransactionPayload<ExtArgs>
        fields: Prisma.PointTransactionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PointTransactionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PointTransactionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PointTransactionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PointTransactionPayload>
          }
          findFirst: {
            args: Prisma.PointTransactionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PointTransactionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PointTransactionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PointTransactionPayload>
          }
          findMany: {
            args: Prisma.PointTransactionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PointTransactionPayload>[]
          }
          create: {
            args: Prisma.PointTransactionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PointTransactionPayload>
          }
          createMany: {
            args: Prisma.PointTransactionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PointTransactionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PointTransactionPayload>[]
          }
          delete: {
            args: Prisma.PointTransactionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PointTransactionPayload>
          }
          update: {
            args: Prisma.PointTransactionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PointTransactionPayload>
          }
          deleteMany: {
            args: Prisma.PointTransactionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PointTransactionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PointTransactionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PointTransactionPayload>[]
          }
          upsert: {
            args: Prisma.PointTransactionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PointTransactionPayload>
          }
          aggregate: {
            args: Prisma.PointTransactionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePointTransaction>
          }
          groupBy: {
            args: Prisma.PointTransactionGroupByArgs<ExtArgs>
            result: $Utils.Optional<PointTransactionGroupByOutputType>[]
          }
          count: {
            args: Prisma.PointTransactionCountArgs<ExtArgs>
            result: $Utils.Optional<PointTransactionCountAggregateOutputType> | number
          }
        }
      }
      ProgramSetting: {
        payload: Prisma.$ProgramSettingPayload<ExtArgs>
        fields: Prisma.ProgramSettingFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProgramSettingFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramSettingPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProgramSettingFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramSettingPayload>
          }
          findFirst: {
            args: Prisma.ProgramSettingFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramSettingPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProgramSettingFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramSettingPayload>
          }
          findMany: {
            args: Prisma.ProgramSettingFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramSettingPayload>[]
          }
          create: {
            args: Prisma.ProgramSettingCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramSettingPayload>
          }
          createMany: {
            args: Prisma.ProgramSettingCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProgramSettingCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramSettingPayload>[]
          }
          delete: {
            args: Prisma.ProgramSettingDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramSettingPayload>
          }
          update: {
            args: Prisma.ProgramSettingUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramSettingPayload>
          }
          deleteMany: {
            args: Prisma.ProgramSettingDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProgramSettingUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProgramSettingUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramSettingPayload>[]
          }
          upsert: {
            args: Prisma.ProgramSettingUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProgramSettingPayload>
          }
          aggregate: {
            args: Prisma.ProgramSettingAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProgramSetting>
          }
          groupBy: {
            args: Prisma.ProgramSettingGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProgramSettingGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProgramSettingCountArgs<ExtArgs>
            result: $Utils.Optional<ProgramSettingCountAggregateOutputType> | number
          }
        }
      }
      VipTier: {
        payload: Prisma.$VipTierPayload<ExtArgs>
        fields: Prisma.VipTierFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VipTierFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VipTierPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VipTierFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VipTierPayload>
          }
          findFirst: {
            args: Prisma.VipTierFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VipTierPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VipTierFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VipTierPayload>
          }
          findMany: {
            args: Prisma.VipTierFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VipTierPayload>[]
          }
          create: {
            args: Prisma.VipTierCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VipTierPayload>
          }
          createMany: {
            args: Prisma.VipTierCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VipTierCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VipTierPayload>[]
          }
          delete: {
            args: Prisma.VipTierDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VipTierPayload>
          }
          update: {
            args: Prisma.VipTierUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VipTierPayload>
          }
          deleteMany: {
            args: Prisma.VipTierDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VipTierUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.VipTierUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VipTierPayload>[]
          }
          upsert: {
            args: Prisma.VipTierUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VipTierPayload>
          }
          aggregate: {
            args: Prisma.VipTierAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVipTier>
          }
          groupBy: {
            args: Prisma.VipTierGroupByArgs<ExtArgs>
            result: $Utils.Optional<VipTierGroupByOutputType>[]
          }
          count: {
            args: Prisma.VipTierCountArgs<ExtArgs>
            result: $Utils.Optional<VipTierCountAggregateOutputType> | number
          }
        }
      }
      VipBenefit: {
        payload: Prisma.$VipBenefitPayload<ExtArgs>
        fields: Prisma.VipBenefitFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VipBenefitFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VipBenefitPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VipBenefitFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VipBenefitPayload>
          }
          findFirst: {
            args: Prisma.VipBenefitFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VipBenefitPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VipBenefitFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VipBenefitPayload>
          }
          findMany: {
            args: Prisma.VipBenefitFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VipBenefitPayload>[]
          }
          create: {
            args: Prisma.VipBenefitCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VipBenefitPayload>
          }
          createMany: {
            args: Prisma.VipBenefitCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VipBenefitCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VipBenefitPayload>[]
          }
          delete: {
            args: Prisma.VipBenefitDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VipBenefitPayload>
          }
          update: {
            args: Prisma.VipBenefitUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VipBenefitPayload>
          }
          deleteMany: {
            args: Prisma.VipBenefitDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VipBenefitUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.VipBenefitUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VipBenefitPayload>[]
          }
          upsert: {
            args: Prisma.VipBenefitUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VipBenefitPayload>
          }
          aggregate: {
            args: Prisma.VipBenefitAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVipBenefit>
          }
          groupBy: {
            args: Prisma.VipBenefitGroupByArgs<ExtArgs>
            result: $Utils.Optional<VipBenefitGroupByOutputType>[]
          }
          count: {
            args: Prisma.VipBenefitCountArgs<ExtArgs>
            result: $Utils.Optional<VipBenefitCountAggregateOutputType> | number
          }
        }
      }
      ReferralSetting: {
        payload: Prisma.$ReferralSettingPayload<ExtArgs>
        fields: Prisma.ReferralSettingFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ReferralSettingFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReferralSettingPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ReferralSettingFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReferralSettingPayload>
          }
          findFirst: {
            args: Prisma.ReferralSettingFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReferralSettingPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ReferralSettingFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReferralSettingPayload>
          }
          findMany: {
            args: Prisma.ReferralSettingFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReferralSettingPayload>[]
          }
          create: {
            args: Prisma.ReferralSettingCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReferralSettingPayload>
          }
          createMany: {
            args: Prisma.ReferralSettingCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ReferralSettingCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReferralSettingPayload>[]
          }
          delete: {
            args: Prisma.ReferralSettingDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReferralSettingPayload>
          }
          update: {
            args: Prisma.ReferralSettingUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReferralSettingPayload>
          }
          deleteMany: {
            args: Prisma.ReferralSettingDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ReferralSettingUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ReferralSettingUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReferralSettingPayload>[]
          }
          upsert: {
            args: Prisma.ReferralSettingUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ReferralSettingPayload>
          }
          aggregate: {
            args: Prisma.ReferralSettingAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateReferralSetting>
          }
          groupBy: {
            args: Prisma.ReferralSettingGroupByArgs<ExtArgs>
            result: $Utils.Optional<ReferralSettingGroupByOutputType>[]
          }
          count: {
            args: Prisma.ReferralSettingCountArgs<ExtArgs>
            result: $Utils.Optional<ReferralSettingCountAggregateOutputType> | number
          }
        }
      }
      Translation: {
        payload: Prisma.$TranslationPayload<ExtArgs>
        fields: Prisma.TranslationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TranslationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TranslationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TranslationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TranslationPayload>
          }
          findFirst: {
            args: Prisma.TranslationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TranslationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TranslationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TranslationPayload>
          }
          findMany: {
            args: Prisma.TranslationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TranslationPayload>[]
          }
          create: {
            args: Prisma.TranslationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TranslationPayload>
          }
          createMany: {
            args: Prisma.TranslationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TranslationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TranslationPayload>[]
          }
          delete: {
            args: Prisma.TranslationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TranslationPayload>
          }
          update: {
            args: Prisma.TranslationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TranslationPayload>
          }
          deleteMany: {
            args: Prisma.TranslationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TranslationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TranslationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TranslationPayload>[]
          }
          upsert: {
            args: Prisma.TranslationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TranslationPayload>
          }
          aggregate: {
            args: Prisma.TranslationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTranslation>
          }
          groupBy: {
            args: Prisma.TranslationGroupByArgs<ExtArgs>
            result: $Utils.Optional<TranslationGroupByOutputType>[]
          }
          count: {
            args: Prisma.TranslationCountArgs<ExtArgs>
            result: $Utils.Optional<TranslationCountAggregateOutputType> | number
          }
        }
      }
      CartLoyalty: {
        payload: Prisma.$CartLoyaltyPayload<ExtArgs>
        fields: Prisma.CartLoyaltyFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CartLoyaltyFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CartLoyaltyPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CartLoyaltyFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CartLoyaltyPayload>
          }
          findFirst: {
            args: Prisma.CartLoyaltyFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CartLoyaltyPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CartLoyaltyFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CartLoyaltyPayload>
          }
          findMany: {
            args: Prisma.CartLoyaltyFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CartLoyaltyPayload>[]
          }
          create: {
            args: Prisma.CartLoyaltyCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CartLoyaltyPayload>
          }
          createMany: {
            args: Prisma.CartLoyaltyCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CartLoyaltyCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CartLoyaltyPayload>[]
          }
          delete: {
            args: Prisma.CartLoyaltyDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CartLoyaltyPayload>
          }
          update: {
            args: Prisma.CartLoyaltyUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CartLoyaltyPayload>
          }
          deleteMany: {
            args: Prisma.CartLoyaltyDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CartLoyaltyUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CartLoyaltyUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CartLoyaltyPayload>[]
          }
          upsert: {
            args: Prisma.CartLoyaltyUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CartLoyaltyPayload>
          }
          aggregate: {
            args: Prisma.CartLoyaltyAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCartLoyalty>
          }
          groupBy: {
            args: Prisma.CartLoyaltyGroupByArgs<ExtArgs>
            result: $Utils.Optional<CartLoyaltyGroupByOutputType>[]
          }
          count: {
            args: Prisma.CartLoyaltyCountArgs<ExtArgs>
            result: $Utils.Optional<CartLoyaltyCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    session?: SessionOmit
    settings?: SettingsOmit
    program?: ProgramOmit
    customer?: CustomerOmit
    pointTransaction?: PointTransactionOmit
    programSetting?: ProgramSettingOmit
    vipTier?: VipTierOmit
    vipBenefit?: VipBenefitOmit
    referralSetting?: ReferralSettingOmit
    translation?: TranslationOmit
    cartLoyalty?: CartLoyaltyOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type CustomerCountOutputType
   */

  export type CustomerCountOutputType = {
    transactions: number
  }

  export type CustomerCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    transactions?: boolean | CustomerCountOutputTypeCountTransactionsArgs
  }

  // Custom InputTypes
  /**
   * CustomerCountOutputType without action
   */
  export type CustomerCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CustomerCountOutputType
     */
    select?: CustomerCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CustomerCountOutputType without action
   */
  export type CustomerCountOutputTypeCountTransactionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PointTransactionWhereInput
  }


  /**
   * Count Type VipTierCountOutputType
   */

  export type VipTierCountOutputType = {
    benefits: number
  }

  export type VipTierCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    benefits?: boolean | VipTierCountOutputTypeCountBenefitsArgs
  }

  // Custom InputTypes
  /**
   * VipTierCountOutputType without action
   */
  export type VipTierCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VipTierCountOutputType
     */
    select?: VipTierCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * VipTierCountOutputType without action
   */
  export type VipTierCountOutputTypeCountBenefitsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VipBenefitWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Session
   */

  export type AggregateSession = {
    _count: SessionCountAggregateOutputType | null
    _avg: SessionAvgAggregateOutputType | null
    _sum: SessionSumAggregateOutputType | null
    _min: SessionMinAggregateOutputType | null
    _max: SessionMaxAggregateOutputType | null
  }

  export type SessionAvgAggregateOutputType = {
    userId: number | null
  }

  export type SessionSumAggregateOutputType = {
    userId: bigint | null
  }

  export type SessionMinAggregateOutputType = {
    id: string | null
    shop: string | null
    state: string | null
    isOnline: boolean | null
    scope: string | null
    expires: Date | null
    accessToken: string | null
    userId: bigint | null
    firstName: string | null
    lastName: string | null
    email: string | null
    accountOwner: boolean | null
    locale: string | null
    collaborator: boolean | null
    emailVerified: boolean | null
    refreshToken: string | null
    refreshTokenExpires: Date | null
  }

  export type SessionMaxAggregateOutputType = {
    id: string | null
    shop: string | null
    state: string | null
    isOnline: boolean | null
    scope: string | null
    expires: Date | null
    accessToken: string | null
    userId: bigint | null
    firstName: string | null
    lastName: string | null
    email: string | null
    accountOwner: boolean | null
    locale: string | null
    collaborator: boolean | null
    emailVerified: boolean | null
    refreshToken: string | null
    refreshTokenExpires: Date | null
  }

  export type SessionCountAggregateOutputType = {
    id: number
    shop: number
    state: number
    isOnline: number
    scope: number
    expires: number
    accessToken: number
    userId: number
    firstName: number
    lastName: number
    email: number
    accountOwner: number
    locale: number
    collaborator: number
    emailVerified: number
    refreshToken: number
    refreshTokenExpires: number
    _all: number
  }


  export type SessionAvgAggregateInputType = {
    userId?: true
  }

  export type SessionSumAggregateInputType = {
    userId?: true
  }

  export type SessionMinAggregateInputType = {
    id?: true
    shop?: true
    state?: true
    isOnline?: true
    scope?: true
    expires?: true
    accessToken?: true
    userId?: true
    firstName?: true
    lastName?: true
    email?: true
    accountOwner?: true
    locale?: true
    collaborator?: true
    emailVerified?: true
    refreshToken?: true
    refreshTokenExpires?: true
  }

  export type SessionMaxAggregateInputType = {
    id?: true
    shop?: true
    state?: true
    isOnline?: true
    scope?: true
    expires?: true
    accessToken?: true
    userId?: true
    firstName?: true
    lastName?: true
    email?: true
    accountOwner?: true
    locale?: true
    collaborator?: true
    emailVerified?: true
    refreshToken?: true
    refreshTokenExpires?: true
  }

  export type SessionCountAggregateInputType = {
    id?: true
    shop?: true
    state?: true
    isOnline?: true
    scope?: true
    expires?: true
    accessToken?: true
    userId?: true
    firstName?: true
    lastName?: true
    email?: true
    accountOwner?: true
    locale?: true
    collaborator?: true
    emailVerified?: true
    refreshToken?: true
    refreshTokenExpires?: true
    _all?: true
  }

  export type SessionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Session to aggregate.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Sessions
    **/
    _count?: true | SessionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SessionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SessionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SessionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SessionMaxAggregateInputType
  }

  export type GetSessionAggregateType<T extends SessionAggregateArgs> = {
        [P in keyof T & keyof AggregateSession]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSession[P]>
      : GetScalarType<T[P], AggregateSession[P]>
  }




  export type SessionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SessionWhereInput
    orderBy?: SessionOrderByWithAggregationInput | SessionOrderByWithAggregationInput[]
    by: SessionScalarFieldEnum[] | SessionScalarFieldEnum
    having?: SessionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SessionCountAggregateInputType | true
    _avg?: SessionAvgAggregateInputType
    _sum?: SessionSumAggregateInputType
    _min?: SessionMinAggregateInputType
    _max?: SessionMaxAggregateInputType
  }

  export type SessionGroupByOutputType = {
    id: string
    shop: string
    state: string
    isOnline: boolean
    scope: string | null
    expires: Date | null
    accessToken: string
    userId: bigint | null
    firstName: string | null
    lastName: string | null
    email: string | null
    accountOwner: boolean
    locale: string | null
    collaborator: boolean | null
    emailVerified: boolean | null
    refreshToken: string | null
    refreshTokenExpires: Date | null
    _count: SessionCountAggregateOutputType | null
    _avg: SessionAvgAggregateOutputType | null
    _sum: SessionSumAggregateOutputType | null
    _min: SessionMinAggregateOutputType | null
    _max: SessionMaxAggregateOutputType | null
  }

  type GetSessionGroupByPayload<T extends SessionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SessionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SessionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SessionGroupByOutputType[P]>
            : GetScalarType<T[P], SessionGroupByOutputType[P]>
        }
      >
    >


  export type SessionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shop?: boolean
    state?: boolean
    isOnline?: boolean
    scope?: boolean
    expires?: boolean
    accessToken?: boolean
    userId?: boolean
    firstName?: boolean
    lastName?: boolean
    email?: boolean
    accountOwner?: boolean
    locale?: boolean
    collaborator?: boolean
    emailVerified?: boolean
    refreshToken?: boolean
    refreshTokenExpires?: boolean
  }, ExtArgs["result"]["session"]>

  export type SessionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shop?: boolean
    state?: boolean
    isOnline?: boolean
    scope?: boolean
    expires?: boolean
    accessToken?: boolean
    userId?: boolean
    firstName?: boolean
    lastName?: boolean
    email?: boolean
    accountOwner?: boolean
    locale?: boolean
    collaborator?: boolean
    emailVerified?: boolean
    refreshToken?: boolean
    refreshTokenExpires?: boolean
  }, ExtArgs["result"]["session"]>

  export type SessionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shop?: boolean
    state?: boolean
    isOnline?: boolean
    scope?: boolean
    expires?: boolean
    accessToken?: boolean
    userId?: boolean
    firstName?: boolean
    lastName?: boolean
    email?: boolean
    accountOwner?: boolean
    locale?: boolean
    collaborator?: boolean
    emailVerified?: boolean
    refreshToken?: boolean
    refreshTokenExpires?: boolean
  }, ExtArgs["result"]["session"]>

  export type SessionSelectScalar = {
    id?: boolean
    shop?: boolean
    state?: boolean
    isOnline?: boolean
    scope?: boolean
    expires?: boolean
    accessToken?: boolean
    userId?: boolean
    firstName?: boolean
    lastName?: boolean
    email?: boolean
    accountOwner?: boolean
    locale?: boolean
    collaborator?: boolean
    emailVerified?: boolean
    refreshToken?: boolean
    refreshTokenExpires?: boolean
  }

  export type SessionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "shop" | "state" | "isOnline" | "scope" | "expires" | "accessToken" | "userId" | "firstName" | "lastName" | "email" | "accountOwner" | "locale" | "collaborator" | "emailVerified" | "refreshToken" | "refreshTokenExpires", ExtArgs["result"]["session"]>

  export type $SessionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Session"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      shop: string
      state: string
      isOnline: boolean
      scope: string | null
      expires: Date | null
      accessToken: string
      userId: bigint | null
      firstName: string | null
      lastName: string | null
      email: string | null
      accountOwner: boolean
      locale: string | null
      collaborator: boolean | null
      emailVerified: boolean | null
      refreshToken: string | null
      refreshTokenExpires: Date | null
    }, ExtArgs["result"]["session"]>
    composites: {}
  }

  type SessionGetPayload<S extends boolean | null | undefined | SessionDefaultArgs> = $Result.GetResult<Prisma.$SessionPayload, S>

  type SessionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SessionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SessionCountAggregateInputType | true
    }

  export interface SessionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Session'], meta: { name: 'Session' } }
    /**
     * Find zero or one Session that matches the filter.
     * @param {SessionFindUniqueArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SessionFindUniqueArgs>(args: SelectSubset<T, SessionFindUniqueArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Session that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SessionFindUniqueOrThrowArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SessionFindUniqueOrThrowArgs>(args: SelectSubset<T, SessionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Session that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionFindFirstArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SessionFindFirstArgs>(args?: SelectSubset<T, SessionFindFirstArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Session that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionFindFirstOrThrowArgs} args - Arguments to find a Session
     * @example
     * // Get one Session
     * const session = await prisma.session.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SessionFindFirstOrThrowArgs>(args?: SelectSubset<T, SessionFindFirstOrThrowArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Sessions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Sessions
     * const sessions = await prisma.session.findMany()
     * 
     * // Get first 10 Sessions
     * const sessions = await prisma.session.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const sessionWithIdOnly = await prisma.session.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SessionFindManyArgs>(args?: SelectSubset<T, SessionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Session.
     * @param {SessionCreateArgs} args - Arguments to create a Session.
     * @example
     * // Create one Session
     * const Session = await prisma.session.create({
     *   data: {
     *     // ... data to create a Session
     *   }
     * })
     * 
     */
    create<T extends SessionCreateArgs>(args: SelectSubset<T, SessionCreateArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Sessions.
     * @param {SessionCreateManyArgs} args - Arguments to create many Sessions.
     * @example
     * // Create many Sessions
     * const session = await prisma.session.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SessionCreateManyArgs>(args?: SelectSubset<T, SessionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Sessions and returns the data saved in the database.
     * @param {SessionCreateManyAndReturnArgs} args - Arguments to create many Sessions.
     * @example
     * // Create many Sessions
     * const session = await prisma.session.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Sessions and only return the `id`
     * const sessionWithIdOnly = await prisma.session.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SessionCreateManyAndReturnArgs>(args?: SelectSubset<T, SessionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Session.
     * @param {SessionDeleteArgs} args - Arguments to delete one Session.
     * @example
     * // Delete one Session
     * const Session = await prisma.session.delete({
     *   where: {
     *     // ... filter to delete one Session
     *   }
     * })
     * 
     */
    delete<T extends SessionDeleteArgs>(args: SelectSubset<T, SessionDeleteArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Session.
     * @param {SessionUpdateArgs} args - Arguments to update one Session.
     * @example
     * // Update one Session
     * const session = await prisma.session.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SessionUpdateArgs>(args: SelectSubset<T, SessionUpdateArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Sessions.
     * @param {SessionDeleteManyArgs} args - Arguments to filter Sessions to delete.
     * @example
     * // Delete a few Sessions
     * const { count } = await prisma.session.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SessionDeleteManyArgs>(args?: SelectSubset<T, SessionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Sessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Sessions
     * const session = await prisma.session.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SessionUpdateManyArgs>(args: SelectSubset<T, SessionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Sessions and returns the data updated in the database.
     * @param {SessionUpdateManyAndReturnArgs} args - Arguments to update many Sessions.
     * @example
     * // Update many Sessions
     * const session = await prisma.session.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Sessions and only return the `id`
     * const sessionWithIdOnly = await prisma.session.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SessionUpdateManyAndReturnArgs>(args: SelectSubset<T, SessionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Session.
     * @param {SessionUpsertArgs} args - Arguments to update or create a Session.
     * @example
     * // Update or create a Session
     * const session = await prisma.session.upsert({
     *   create: {
     *     // ... data to create a Session
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Session we want to update
     *   }
     * })
     */
    upsert<T extends SessionUpsertArgs>(args: SelectSubset<T, SessionUpsertArgs<ExtArgs>>): Prisma__SessionClient<$Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Sessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionCountArgs} args - Arguments to filter Sessions to count.
     * @example
     * // Count the number of Sessions
     * const count = await prisma.session.count({
     *   where: {
     *     // ... the filter for the Sessions we want to count
     *   }
     * })
    **/
    count<T extends SessionCountArgs>(
      args?: Subset<T, SessionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SessionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Session.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SessionAggregateArgs>(args: Subset<T, SessionAggregateArgs>): Prisma.PrismaPromise<GetSessionAggregateType<T>>

    /**
     * Group by Session.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SessionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SessionGroupByArgs['orderBy'] }
        : { orderBy?: SessionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SessionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSessionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Session model
   */
  readonly fields: SessionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Session.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SessionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Session model
   */
  interface SessionFieldRefs {
    readonly id: FieldRef<"Session", 'String'>
    readonly shop: FieldRef<"Session", 'String'>
    readonly state: FieldRef<"Session", 'String'>
    readonly isOnline: FieldRef<"Session", 'Boolean'>
    readonly scope: FieldRef<"Session", 'String'>
    readonly expires: FieldRef<"Session", 'DateTime'>
    readonly accessToken: FieldRef<"Session", 'String'>
    readonly userId: FieldRef<"Session", 'BigInt'>
    readonly firstName: FieldRef<"Session", 'String'>
    readonly lastName: FieldRef<"Session", 'String'>
    readonly email: FieldRef<"Session", 'String'>
    readonly accountOwner: FieldRef<"Session", 'Boolean'>
    readonly locale: FieldRef<"Session", 'String'>
    readonly collaborator: FieldRef<"Session", 'Boolean'>
    readonly emailVerified: FieldRef<"Session", 'Boolean'>
    readonly refreshToken: FieldRef<"Session", 'String'>
    readonly refreshTokenExpires: FieldRef<"Session", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Session findUnique
   */
  export type SessionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session findUniqueOrThrow
   */
  export type SessionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session findFirst
   */
  export type SessionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Sessions.
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Sessions.
     */
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * Session findFirstOrThrow
   */
  export type SessionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Filter, which Session to fetch.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Sessions.
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Sessions.
     */
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * Session findMany
   */
  export type SessionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Filter, which Sessions to fetch.
     */
    where?: SessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Sessions to fetch.
     */
    orderBy?: SessionOrderByWithRelationInput | SessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Sessions.
     */
    cursor?: SessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Sessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Sessions.
     */
    skip?: number
    distinct?: SessionScalarFieldEnum | SessionScalarFieldEnum[]
  }

  /**
   * Session create
   */
  export type SessionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * The data needed to create a Session.
     */
    data: XOR<SessionCreateInput, SessionUncheckedCreateInput>
  }

  /**
   * Session createMany
   */
  export type SessionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Sessions.
     */
    data: SessionCreateManyInput | SessionCreateManyInput[]
  }

  /**
   * Session createManyAndReturn
   */
  export type SessionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * The data used to create many Sessions.
     */
    data: SessionCreateManyInput | SessionCreateManyInput[]
  }

  /**
   * Session update
   */
  export type SessionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * The data needed to update a Session.
     */
    data: XOR<SessionUpdateInput, SessionUncheckedUpdateInput>
    /**
     * Choose, which Session to update.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session updateMany
   */
  export type SessionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Sessions.
     */
    data: XOR<SessionUpdateManyMutationInput, SessionUncheckedUpdateManyInput>
    /**
     * Filter which Sessions to update
     */
    where?: SessionWhereInput
    /**
     * Limit how many Sessions to update.
     */
    limit?: number
  }

  /**
   * Session updateManyAndReturn
   */
  export type SessionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * The data used to update Sessions.
     */
    data: XOR<SessionUpdateManyMutationInput, SessionUncheckedUpdateManyInput>
    /**
     * Filter which Sessions to update
     */
    where?: SessionWhereInput
    /**
     * Limit how many Sessions to update.
     */
    limit?: number
  }

  /**
   * Session upsert
   */
  export type SessionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * The filter to search for the Session to update in case it exists.
     */
    where: SessionWhereUniqueInput
    /**
     * In case the Session found by the `where` argument doesn't exist, create a new Session with this data.
     */
    create: XOR<SessionCreateInput, SessionUncheckedCreateInput>
    /**
     * In case the Session was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SessionUpdateInput, SessionUncheckedUpdateInput>
  }

  /**
   * Session delete
   */
  export type SessionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
    /**
     * Filter which Session to delete.
     */
    where: SessionWhereUniqueInput
  }

  /**
   * Session deleteMany
   */
  export type SessionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Sessions to delete
     */
    where?: SessionWhereInput
    /**
     * Limit how many Sessions to delete.
     */
    limit?: number
  }

  /**
   * Session without action
   */
  export type SessionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Session
     */
    select?: SessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Session
     */
    omit?: SessionOmit<ExtArgs> | null
  }


  /**
   * Model Settings
   */

  export type AggregateSettings = {
    _count: SettingsCountAggregateOutputType | null
    _avg: SettingsAvgAggregateOutputType | null
    _sum: SettingsSumAggregateOutputType | null
    _min: SettingsMinAggregateOutputType | null
    _max: SettingsMaxAggregateOutputType | null
  }

  export type SettingsAvgAggregateOutputType = {
    id: number | null
  }

  export type SettingsSumAggregateOutputType = {
    id: number | null
  }

  export type SettingsMinAggregateOutputType = {
    id: number | null
    shop: string | null
    appEmbed: boolean | null
    redeemInCart: boolean | null
    dedicatedPage: boolean | null
    customerAccounts: boolean | null
    thankYouPage: boolean | null
    productPage: boolean | null
    checkout: boolean | null
    upsellInCart: boolean | null
  }

  export type SettingsMaxAggregateOutputType = {
    id: number | null
    shop: string | null
    appEmbed: boolean | null
    redeemInCart: boolean | null
    dedicatedPage: boolean | null
    customerAccounts: boolean | null
    thankYouPage: boolean | null
    productPage: boolean | null
    checkout: boolean | null
    upsellInCart: boolean | null
  }

  export type SettingsCountAggregateOutputType = {
    id: number
    shop: number
    appEmbed: number
    redeemInCart: number
    dedicatedPage: number
    customerAccounts: number
    thankYouPage: number
    productPage: number
    checkout: number
    upsellInCart: number
    _all: number
  }


  export type SettingsAvgAggregateInputType = {
    id?: true
  }

  export type SettingsSumAggregateInputType = {
    id?: true
  }

  export type SettingsMinAggregateInputType = {
    id?: true
    shop?: true
    appEmbed?: true
    redeemInCart?: true
    dedicatedPage?: true
    customerAccounts?: true
    thankYouPage?: true
    productPage?: true
    checkout?: true
    upsellInCart?: true
  }

  export type SettingsMaxAggregateInputType = {
    id?: true
    shop?: true
    appEmbed?: true
    redeemInCart?: true
    dedicatedPage?: true
    customerAccounts?: true
    thankYouPage?: true
    productPage?: true
    checkout?: true
    upsellInCart?: true
  }

  export type SettingsCountAggregateInputType = {
    id?: true
    shop?: true
    appEmbed?: true
    redeemInCart?: true
    dedicatedPage?: true
    customerAccounts?: true
    thankYouPage?: true
    productPage?: true
    checkout?: true
    upsellInCart?: true
    _all?: true
  }

  export type SettingsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Settings to aggregate.
     */
    where?: SettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Settings to fetch.
     */
    orderBy?: SettingsOrderByWithRelationInput | SettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Settings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Settings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Settings
    **/
    _count?: true | SettingsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SettingsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SettingsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SettingsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SettingsMaxAggregateInputType
  }

  export type GetSettingsAggregateType<T extends SettingsAggregateArgs> = {
        [P in keyof T & keyof AggregateSettings]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSettings[P]>
      : GetScalarType<T[P], AggregateSettings[P]>
  }




  export type SettingsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SettingsWhereInput
    orderBy?: SettingsOrderByWithAggregationInput | SettingsOrderByWithAggregationInput[]
    by: SettingsScalarFieldEnum[] | SettingsScalarFieldEnum
    having?: SettingsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SettingsCountAggregateInputType | true
    _avg?: SettingsAvgAggregateInputType
    _sum?: SettingsSumAggregateInputType
    _min?: SettingsMinAggregateInputType
    _max?: SettingsMaxAggregateInputType
  }

  export type SettingsGroupByOutputType = {
    id: number
    shop: string
    appEmbed: boolean
    redeemInCart: boolean
    dedicatedPage: boolean
    customerAccounts: boolean
    thankYouPage: boolean
    productPage: boolean
    checkout: boolean
    upsellInCart: boolean
    _count: SettingsCountAggregateOutputType | null
    _avg: SettingsAvgAggregateOutputType | null
    _sum: SettingsSumAggregateOutputType | null
    _min: SettingsMinAggregateOutputType | null
    _max: SettingsMaxAggregateOutputType | null
  }

  type GetSettingsGroupByPayload<T extends SettingsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SettingsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SettingsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SettingsGroupByOutputType[P]>
            : GetScalarType<T[P], SettingsGroupByOutputType[P]>
        }
      >
    >


  export type SettingsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shop?: boolean
    appEmbed?: boolean
    redeemInCart?: boolean
    dedicatedPage?: boolean
    customerAccounts?: boolean
    thankYouPage?: boolean
    productPage?: boolean
    checkout?: boolean
    upsellInCart?: boolean
  }, ExtArgs["result"]["settings"]>

  export type SettingsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shop?: boolean
    appEmbed?: boolean
    redeemInCart?: boolean
    dedicatedPage?: boolean
    customerAccounts?: boolean
    thankYouPage?: boolean
    productPage?: boolean
    checkout?: boolean
    upsellInCart?: boolean
  }, ExtArgs["result"]["settings"]>

  export type SettingsSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shop?: boolean
    appEmbed?: boolean
    redeemInCart?: boolean
    dedicatedPage?: boolean
    customerAccounts?: boolean
    thankYouPage?: boolean
    productPage?: boolean
    checkout?: boolean
    upsellInCart?: boolean
  }, ExtArgs["result"]["settings"]>

  export type SettingsSelectScalar = {
    id?: boolean
    shop?: boolean
    appEmbed?: boolean
    redeemInCart?: boolean
    dedicatedPage?: boolean
    customerAccounts?: boolean
    thankYouPage?: boolean
    productPage?: boolean
    checkout?: boolean
    upsellInCart?: boolean
  }

  export type SettingsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "shop" | "appEmbed" | "redeemInCart" | "dedicatedPage" | "customerAccounts" | "thankYouPage" | "productPage" | "checkout" | "upsellInCart", ExtArgs["result"]["settings"]>

  export type $SettingsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Settings"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      shop: string
      appEmbed: boolean
      redeemInCart: boolean
      dedicatedPage: boolean
      customerAccounts: boolean
      thankYouPage: boolean
      productPage: boolean
      checkout: boolean
      upsellInCart: boolean
    }, ExtArgs["result"]["settings"]>
    composites: {}
  }

  type SettingsGetPayload<S extends boolean | null | undefined | SettingsDefaultArgs> = $Result.GetResult<Prisma.$SettingsPayload, S>

  type SettingsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SettingsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SettingsCountAggregateInputType | true
    }

  export interface SettingsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Settings'], meta: { name: 'Settings' } }
    /**
     * Find zero or one Settings that matches the filter.
     * @param {SettingsFindUniqueArgs} args - Arguments to find a Settings
     * @example
     * // Get one Settings
     * const settings = await prisma.settings.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SettingsFindUniqueArgs>(args: SelectSubset<T, SettingsFindUniqueArgs<ExtArgs>>): Prisma__SettingsClient<$Result.GetResult<Prisma.$SettingsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Settings that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SettingsFindUniqueOrThrowArgs} args - Arguments to find a Settings
     * @example
     * // Get one Settings
     * const settings = await prisma.settings.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SettingsFindUniqueOrThrowArgs>(args: SelectSubset<T, SettingsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SettingsClient<$Result.GetResult<Prisma.$SettingsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Settings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SettingsFindFirstArgs} args - Arguments to find a Settings
     * @example
     * // Get one Settings
     * const settings = await prisma.settings.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SettingsFindFirstArgs>(args?: SelectSubset<T, SettingsFindFirstArgs<ExtArgs>>): Prisma__SettingsClient<$Result.GetResult<Prisma.$SettingsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Settings that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SettingsFindFirstOrThrowArgs} args - Arguments to find a Settings
     * @example
     * // Get one Settings
     * const settings = await prisma.settings.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SettingsFindFirstOrThrowArgs>(args?: SelectSubset<T, SettingsFindFirstOrThrowArgs<ExtArgs>>): Prisma__SettingsClient<$Result.GetResult<Prisma.$SettingsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Settings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SettingsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Settings
     * const settings = await prisma.settings.findMany()
     * 
     * // Get first 10 Settings
     * const settings = await prisma.settings.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const settingsWithIdOnly = await prisma.settings.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SettingsFindManyArgs>(args?: SelectSubset<T, SettingsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SettingsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Settings.
     * @param {SettingsCreateArgs} args - Arguments to create a Settings.
     * @example
     * // Create one Settings
     * const Settings = await prisma.settings.create({
     *   data: {
     *     // ... data to create a Settings
     *   }
     * })
     * 
     */
    create<T extends SettingsCreateArgs>(args: SelectSubset<T, SettingsCreateArgs<ExtArgs>>): Prisma__SettingsClient<$Result.GetResult<Prisma.$SettingsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Settings.
     * @param {SettingsCreateManyArgs} args - Arguments to create many Settings.
     * @example
     * // Create many Settings
     * const settings = await prisma.settings.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SettingsCreateManyArgs>(args?: SelectSubset<T, SettingsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Settings and returns the data saved in the database.
     * @param {SettingsCreateManyAndReturnArgs} args - Arguments to create many Settings.
     * @example
     * // Create many Settings
     * const settings = await prisma.settings.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Settings and only return the `id`
     * const settingsWithIdOnly = await prisma.settings.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SettingsCreateManyAndReturnArgs>(args?: SelectSubset<T, SettingsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SettingsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Settings.
     * @param {SettingsDeleteArgs} args - Arguments to delete one Settings.
     * @example
     * // Delete one Settings
     * const Settings = await prisma.settings.delete({
     *   where: {
     *     // ... filter to delete one Settings
     *   }
     * })
     * 
     */
    delete<T extends SettingsDeleteArgs>(args: SelectSubset<T, SettingsDeleteArgs<ExtArgs>>): Prisma__SettingsClient<$Result.GetResult<Prisma.$SettingsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Settings.
     * @param {SettingsUpdateArgs} args - Arguments to update one Settings.
     * @example
     * // Update one Settings
     * const settings = await prisma.settings.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SettingsUpdateArgs>(args: SelectSubset<T, SettingsUpdateArgs<ExtArgs>>): Prisma__SettingsClient<$Result.GetResult<Prisma.$SettingsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Settings.
     * @param {SettingsDeleteManyArgs} args - Arguments to filter Settings to delete.
     * @example
     * // Delete a few Settings
     * const { count } = await prisma.settings.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SettingsDeleteManyArgs>(args?: SelectSubset<T, SettingsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Settings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SettingsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Settings
     * const settings = await prisma.settings.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SettingsUpdateManyArgs>(args: SelectSubset<T, SettingsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Settings and returns the data updated in the database.
     * @param {SettingsUpdateManyAndReturnArgs} args - Arguments to update many Settings.
     * @example
     * // Update many Settings
     * const settings = await prisma.settings.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Settings and only return the `id`
     * const settingsWithIdOnly = await prisma.settings.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SettingsUpdateManyAndReturnArgs>(args: SelectSubset<T, SettingsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SettingsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Settings.
     * @param {SettingsUpsertArgs} args - Arguments to update or create a Settings.
     * @example
     * // Update or create a Settings
     * const settings = await prisma.settings.upsert({
     *   create: {
     *     // ... data to create a Settings
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Settings we want to update
     *   }
     * })
     */
    upsert<T extends SettingsUpsertArgs>(args: SelectSubset<T, SettingsUpsertArgs<ExtArgs>>): Prisma__SettingsClient<$Result.GetResult<Prisma.$SettingsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Settings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SettingsCountArgs} args - Arguments to filter Settings to count.
     * @example
     * // Count the number of Settings
     * const count = await prisma.settings.count({
     *   where: {
     *     // ... the filter for the Settings we want to count
     *   }
     * })
    **/
    count<T extends SettingsCountArgs>(
      args?: Subset<T, SettingsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SettingsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Settings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SettingsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SettingsAggregateArgs>(args: Subset<T, SettingsAggregateArgs>): Prisma.PrismaPromise<GetSettingsAggregateType<T>>

    /**
     * Group by Settings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SettingsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SettingsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SettingsGroupByArgs['orderBy'] }
        : { orderBy?: SettingsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SettingsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSettingsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Settings model
   */
  readonly fields: SettingsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Settings.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SettingsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Settings model
   */
  interface SettingsFieldRefs {
    readonly id: FieldRef<"Settings", 'Int'>
    readonly shop: FieldRef<"Settings", 'String'>
    readonly appEmbed: FieldRef<"Settings", 'Boolean'>
    readonly redeemInCart: FieldRef<"Settings", 'Boolean'>
    readonly dedicatedPage: FieldRef<"Settings", 'Boolean'>
    readonly customerAccounts: FieldRef<"Settings", 'Boolean'>
    readonly thankYouPage: FieldRef<"Settings", 'Boolean'>
    readonly productPage: FieldRef<"Settings", 'Boolean'>
    readonly checkout: FieldRef<"Settings", 'Boolean'>
    readonly upsellInCart: FieldRef<"Settings", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * Settings findUnique
   */
  export type SettingsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Settings
     */
    select?: SettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Settings
     */
    omit?: SettingsOmit<ExtArgs> | null
    /**
     * Filter, which Settings to fetch.
     */
    where: SettingsWhereUniqueInput
  }

  /**
   * Settings findUniqueOrThrow
   */
  export type SettingsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Settings
     */
    select?: SettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Settings
     */
    omit?: SettingsOmit<ExtArgs> | null
    /**
     * Filter, which Settings to fetch.
     */
    where: SettingsWhereUniqueInput
  }

  /**
   * Settings findFirst
   */
  export type SettingsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Settings
     */
    select?: SettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Settings
     */
    omit?: SettingsOmit<ExtArgs> | null
    /**
     * Filter, which Settings to fetch.
     */
    where?: SettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Settings to fetch.
     */
    orderBy?: SettingsOrderByWithRelationInput | SettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Settings.
     */
    cursor?: SettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Settings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Settings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Settings.
     */
    distinct?: SettingsScalarFieldEnum | SettingsScalarFieldEnum[]
  }

  /**
   * Settings findFirstOrThrow
   */
  export type SettingsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Settings
     */
    select?: SettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Settings
     */
    omit?: SettingsOmit<ExtArgs> | null
    /**
     * Filter, which Settings to fetch.
     */
    where?: SettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Settings to fetch.
     */
    orderBy?: SettingsOrderByWithRelationInput | SettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Settings.
     */
    cursor?: SettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Settings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Settings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Settings.
     */
    distinct?: SettingsScalarFieldEnum | SettingsScalarFieldEnum[]
  }

  /**
   * Settings findMany
   */
  export type SettingsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Settings
     */
    select?: SettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Settings
     */
    omit?: SettingsOmit<ExtArgs> | null
    /**
     * Filter, which Settings to fetch.
     */
    where?: SettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Settings to fetch.
     */
    orderBy?: SettingsOrderByWithRelationInput | SettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Settings.
     */
    cursor?: SettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Settings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Settings.
     */
    skip?: number
    distinct?: SettingsScalarFieldEnum | SettingsScalarFieldEnum[]
  }

  /**
   * Settings create
   */
  export type SettingsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Settings
     */
    select?: SettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Settings
     */
    omit?: SettingsOmit<ExtArgs> | null
    /**
     * The data needed to create a Settings.
     */
    data: XOR<SettingsCreateInput, SettingsUncheckedCreateInput>
  }

  /**
   * Settings createMany
   */
  export type SettingsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Settings.
     */
    data: SettingsCreateManyInput | SettingsCreateManyInput[]
  }

  /**
   * Settings createManyAndReturn
   */
  export type SettingsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Settings
     */
    select?: SettingsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Settings
     */
    omit?: SettingsOmit<ExtArgs> | null
    /**
     * The data used to create many Settings.
     */
    data: SettingsCreateManyInput | SettingsCreateManyInput[]
  }

  /**
   * Settings update
   */
  export type SettingsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Settings
     */
    select?: SettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Settings
     */
    omit?: SettingsOmit<ExtArgs> | null
    /**
     * The data needed to update a Settings.
     */
    data: XOR<SettingsUpdateInput, SettingsUncheckedUpdateInput>
    /**
     * Choose, which Settings to update.
     */
    where: SettingsWhereUniqueInput
  }

  /**
   * Settings updateMany
   */
  export type SettingsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Settings.
     */
    data: XOR<SettingsUpdateManyMutationInput, SettingsUncheckedUpdateManyInput>
    /**
     * Filter which Settings to update
     */
    where?: SettingsWhereInput
    /**
     * Limit how many Settings to update.
     */
    limit?: number
  }

  /**
   * Settings updateManyAndReturn
   */
  export type SettingsUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Settings
     */
    select?: SettingsSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Settings
     */
    omit?: SettingsOmit<ExtArgs> | null
    /**
     * The data used to update Settings.
     */
    data: XOR<SettingsUpdateManyMutationInput, SettingsUncheckedUpdateManyInput>
    /**
     * Filter which Settings to update
     */
    where?: SettingsWhereInput
    /**
     * Limit how many Settings to update.
     */
    limit?: number
  }

  /**
   * Settings upsert
   */
  export type SettingsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Settings
     */
    select?: SettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Settings
     */
    omit?: SettingsOmit<ExtArgs> | null
    /**
     * The filter to search for the Settings to update in case it exists.
     */
    where: SettingsWhereUniqueInput
    /**
     * In case the Settings found by the `where` argument doesn't exist, create a new Settings with this data.
     */
    create: XOR<SettingsCreateInput, SettingsUncheckedCreateInput>
    /**
     * In case the Settings was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SettingsUpdateInput, SettingsUncheckedUpdateInput>
  }

  /**
   * Settings delete
   */
  export type SettingsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Settings
     */
    select?: SettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Settings
     */
    omit?: SettingsOmit<ExtArgs> | null
    /**
     * Filter which Settings to delete.
     */
    where: SettingsWhereUniqueInput
  }

  /**
   * Settings deleteMany
   */
  export type SettingsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Settings to delete
     */
    where?: SettingsWhereInput
    /**
     * Limit how many Settings to delete.
     */
    limit?: number
  }

  /**
   * Settings without action
   */
  export type SettingsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Settings
     */
    select?: SettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Settings
     */
    omit?: SettingsOmit<ExtArgs> | null
  }


  /**
   * Model Program
   */

  export type AggregateProgram = {
    _count: ProgramCountAggregateOutputType | null
    _avg: ProgramAvgAggregateOutputType | null
    _sum: ProgramSumAggregateOutputType | null
    _min: ProgramMinAggregateOutputType | null
    _max: ProgramMaxAggregateOutputType | null
  }

  export type ProgramAvgAggregateOutputType = {
    id: number | null
  }

  export type ProgramSumAggregateOutputType = {
    id: number | null
  }

  export type ProgramMinAggregateOutputType = {
    id: number | null
    shop: string | null
    type: string | null
    status: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProgramMaxAggregateOutputType = {
    id: number | null
    shop: string | null
    type: string | null
    status: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProgramCountAggregateOutputType = {
    id: number
    shop: number
    type: number
    status: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ProgramAvgAggregateInputType = {
    id?: true
  }

  export type ProgramSumAggregateInputType = {
    id?: true
  }

  export type ProgramMinAggregateInputType = {
    id?: true
    shop?: true
    type?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProgramMaxAggregateInputType = {
    id?: true
    shop?: true
    type?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProgramCountAggregateInputType = {
    id?: true
    shop?: true
    type?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ProgramAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Program to aggregate.
     */
    where?: ProgramWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Programs to fetch.
     */
    orderBy?: ProgramOrderByWithRelationInput | ProgramOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProgramWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Programs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Programs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Programs
    **/
    _count?: true | ProgramCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProgramAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProgramSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProgramMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProgramMaxAggregateInputType
  }

  export type GetProgramAggregateType<T extends ProgramAggregateArgs> = {
        [P in keyof T & keyof AggregateProgram]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProgram[P]>
      : GetScalarType<T[P], AggregateProgram[P]>
  }




  export type ProgramGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProgramWhereInput
    orderBy?: ProgramOrderByWithAggregationInput | ProgramOrderByWithAggregationInput[]
    by: ProgramScalarFieldEnum[] | ProgramScalarFieldEnum
    having?: ProgramScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProgramCountAggregateInputType | true
    _avg?: ProgramAvgAggregateInputType
    _sum?: ProgramSumAggregateInputType
    _min?: ProgramMinAggregateInputType
    _max?: ProgramMaxAggregateInputType
  }

  export type ProgramGroupByOutputType = {
    id: number
    shop: string
    type: string
    status: string
    createdAt: Date
    updatedAt: Date
    _count: ProgramCountAggregateOutputType | null
    _avg: ProgramAvgAggregateOutputType | null
    _sum: ProgramSumAggregateOutputType | null
    _min: ProgramMinAggregateOutputType | null
    _max: ProgramMaxAggregateOutputType | null
  }

  type GetProgramGroupByPayload<T extends ProgramGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProgramGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProgramGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProgramGroupByOutputType[P]>
            : GetScalarType<T[P], ProgramGroupByOutputType[P]>
        }
      >
    >


  export type ProgramSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shop?: boolean
    type?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["program"]>

  export type ProgramSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shop?: boolean
    type?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["program"]>

  export type ProgramSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shop?: boolean
    type?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["program"]>

  export type ProgramSelectScalar = {
    id?: boolean
    shop?: boolean
    type?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ProgramOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "shop" | "type" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["program"]>

  export type $ProgramPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Program"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      shop: string
      type: string
      status: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["program"]>
    composites: {}
  }

  type ProgramGetPayload<S extends boolean | null | undefined | ProgramDefaultArgs> = $Result.GetResult<Prisma.$ProgramPayload, S>

  type ProgramCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProgramFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProgramCountAggregateInputType | true
    }

  export interface ProgramDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Program'], meta: { name: 'Program' } }
    /**
     * Find zero or one Program that matches the filter.
     * @param {ProgramFindUniqueArgs} args - Arguments to find a Program
     * @example
     * // Get one Program
     * const program = await prisma.program.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProgramFindUniqueArgs>(args: SelectSubset<T, ProgramFindUniqueArgs<ExtArgs>>): Prisma__ProgramClient<$Result.GetResult<Prisma.$ProgramPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Program that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProgramFindUniqueOrThrowArgs} args - Arguments to find a Program
     * @example
     * // Get one Program
     * const program = await prisma.program.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProgramFindUniqueOrThrowArgs>(args: SelectSubset<T, ProgramFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProgramClient<$Result.GetResult<Prisma.$ProgramPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Program that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProgramFindFirstArgs} args - Arguments to find a Program
     * @example
     * // Get one Program
     * const program = await prisma.program.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProgramFindFirstArgs>(args?: SelectSubset<T, ProgramFindFirstArgs<ExtArgs>>): Prisma__ProgramClient<$Result.GetResult<Prisma.$ProgramPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Program that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProgramFindFirstOrThrowArgs} args - Arguments to find a Program
     * @example
     * // Get one Program
     * const program = await prisma.program.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProgramFindFirstOrThrowArgs>(args?: SelectSubset<T, ProgramFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProgramClient<$Result.GetResult<Prisma.$ProgramPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Programs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProgramFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Programs
     * const programs = await prisma.program.findMany()
     * 
     * // Get first 10 Programs
     * const programs = await prisma.program.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const programWithIdOnly = await prisma.program.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProgramFindManyArgs>(args?: SelectSubset<T, ProgramFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProgramPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Program.
     * @param {ProgramCreateArgs} args - Arguments to create a Program.
     * @example
     * // Create one Program
     * const Program = await prisma.program.create({
     *   data: {
     *     // ... data to create a Program
     *   }
     * })
     * 
     */
    create<T extends ProgramCreateArgs>(args: SelectSubset<T, ProgramCreateArgs<ExtArgs>>): Prisma__ProgramClient<$Result.GetResult<Prisma.$ProgramPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Programs.
     * @param {ProgramCreateManyArgs} args - Arguments to create many Programs.
     * @example
     * // Create many Programs
     * const program = await prisma.program.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProgramCreateManyArgs>(args?: SelectSubset<T, ProgramCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Programs and returns the data saved in the database.
     * @param {ProgramCreateManyAndReturnArgs} args - Arguments to create many Programs.
     * @example
     * // Create many Programs
     * const program = await prisma.program.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Programs and only return the `id`
     * const programWithIdOnly = await prisma.program.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProgramCreateManyAndReturnArgs>(args?: SelectSubset<T, ProgramCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProgramPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Program.
     * @param {ProgramDeleteArgs} args - Arguments to delete one Program.
     * @example
     * // Delete one Program
     * const Program = await prisma.program.delete({
     *   where: {
     *     // ... filter to delete one Program
     *   }
     * })
     * 
     */
    delete<T extends ProgramDeleteArgs>(args: SelectSubset<T, ProgramDeleteArgs<ExtArgs>>): Prisma__ProgramClient<$Result.GetResult<Prisma.$ProgramPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Program.
     * @param {ProgramUpdateArgs} args - Arguments to update one Program.
     * @example
     * // Update one Program
     * const program = await prisma.program.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProgramUpdateArgs>(args: SelectSubset<T, ProgramUpdateArgs<ExtArgs>>): Prisma__ProgramClient<$Result.GetResult<Prisma.$ProgramPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Programs.
     * @param {ProgramDeleteManyArgs} args - Arguments to filter Programs to delete.
     * @example
     * // Delete a few Programs
     * const { count } = await prisma.program.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProgramDeleteManyArgs>(args?: SelectSubset<T, ProgramDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Programs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProgramUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Programs
     * const program = await prisma.program.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProgramUpdateManyArgs>(args: SelectSubset<T, ProgramUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Programs and returns the data updated in the database.
     * @param {ProgramUpdateManyAndReturnArgs} args - Arguments to update many Programs.
     * @example
     * // Update many Programs
     * const program = await prisma.program.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Programs and only return the `id`
     * const programWithIdOnly = await prisma.program.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProgramUpdateManyAndReturnArgs>(args: SelectSubset<T, ProgramUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProgramPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Program.
     * @param {ProgramUpsertArgs} args - Arguments to update or create a Program.
     * @example
     * // Update or create a Program
     * const program = await prisma.program.upsert({
     *   create: {
     *     // ... data to create a Program
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Program we want to update
     *   }
     * })
     */
    upsert<T extends ProgramUpsertArgs>(args: SelectSubset<T, ProgramUpsertArgs<ExtArgs>>): Prisma__ProgramClient<$Result.GetResult<Prisma.$ProgramPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Programs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProgramCountArgs} args - Arguments to filter Programs to count.
     * @example
     * // Count the number of Programs
     * const count = await prisma.program.count({
     *   where: {
     *     // ... the filter for the Programs we want to count
     *   }
     * })
    **/
    count<T extends ProgramCountArgs>(
      args?: Subset<T, ProgramCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProgramCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Program.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProgramAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProgramAggregateArgs>(args: Subset<T, ProgramAggregateArgs>): Prisma.PrismaPromise<GetProgramAggregateType<T>>

    /**
     * Group by Program.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProgramGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProgramGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProgramGroupByArgs['orderBy'] }
        : { orderBy?: ProgramGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProgramGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProgramGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Program model
   */
  readonly fields: ProgramFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Program.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProgramClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Program model
   */
  interface ProgramFieldRefs {
    readonly id: FieldRef<"Program", 'Int'>
    readonly shop: FieldRef<"Program", 'String'>
    readonly type: FieldRef<"Program", 'String'>
    readonly status: FieldRef<"Program", 'String'>
    readonly createdAt: FieldRef<"Program", 'DateTime'>
    readonly updatedAt: FieldRef<"Program", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Program findUnique
   */
  export type ProgramFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Program
     */
    select?: ProgramSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Program
     */
    omit?: ProgramOmit<ExtArgs> | null
    /**
     * Filter, which Program to fetch.
     */
    where: ProgramWhereUniqueInput
  }

  /**
   * Program findUniqueOrThrow
   */
  export type ProgramFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Program
     */
    select?: ProgramSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Program
     */
    omit?: ProgramOmit<ExtArgs> | null
    /**
     * Filter, which Program to fetch.
     */
    where: ProgramWhereUniqueInput
  }

  /**
   * Program findFirst
   */
  export type ProgramFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Program
     */
    select?: ProgramSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Program
     */
    omit?: ProgramOmit<ExtArgs> | null
    /**
     * Filter, which Program to fetch.
     */
    where?: ProgramWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Programs to fetch.
     */
    orderBy?: ProgramOrderByWithRelationInput | ProgramOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Programs.
     */
    cursor?: ProgramWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Programs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Programs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Programs.
     */
    distinct?: ProgramScalarFieldEnum | ProgramScalarFieldEnum[]
  }

  /**
   * Program findFirstOrThrow
   */
  export type ProgramFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Program
     */
    select?: ProgramSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Program
     */
    omit?: ProgramOmit<ExtArgs> | null
    /**
     * Filter, which Program to fetch.
     */
    where?: ProgramWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Programs to fetch.
     */
    orderBy?: ProgramOrderByWithRelationInput | ProgramOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Programs.
     */
    cursor?: ProgramWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Programs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Programs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Programs.
     */
    distinct?: ProgramScalarFieldEnum | ProgramScalarFieldEnum[]
  }

  /**
   * Program findMany
   */
  export type ProgramFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Program
     */
    select?: ProgramSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Program
     */
    omit?: ProgramOmit<ExtArgs> | null
    /**
     * Filter, which Programs to fetch.
     */
    where?: ProgramWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Programs to fetch.
     */
    orderBy?: ProgramOrderByWithRelationInput | ProgramOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Programs.
     */
    cursor?: ProgramWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Programs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Programs.
     */
    skip?: number
    distinct?: ProgramScalarFieldEnum | ProgramScalarFieldEnum[]
  }

  /**
   * Program create
   */
  export type ProgramCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Program
     */
    select?: ProgramSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Program
     */
    omit?: ProgramOmit<ExtArgs> | null
    /**
     * The data needed to create a Program.
     */
    data: XOR<ProgramCreateInput, ProgramUncheckedCreateInput>
  }

  /**
   * Program createMany
   */
  export type ProgramCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Programs.
     */
    data: ProgramCreateManyInput | ProgramCreateManyInput[]
  }

  /**
   * Program createManyAndReturn
   */
  export type ProgramCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Program
     */
    select?: ProgramSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Program
     */
    omit?: ProgramOmit<ExtArgs> | null
    /**
     * The data used to create many Programs.
     */
    data: ProgramCreateManyInput | ProgramCreateManyInput[]
  }

  /**
   * Program update
   */
  export type ProgramUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Program
     */
    select?: ProgramSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Program
     */
    omit?: ProgramOmit<ExtArgs> | null
    /**
     * The data needed to update a Program.
     */
    data: XOR<ProgramUpdateInput, ProgramUncheckedUpdateInput>
    /**
     * Choose, which Program to update.
     */
    where: ProgramWhereUniqueInput
  }

  /**
   * Program updateMany
   */
  export type ProgramUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Programs.
     */
    data: XOR<ProgramUpdateManyMutationInput, ProgramUncheckedUpdateManyInput>
    /**
     * Filter which Programs to update
     */
    where?: ProgramWhereInput
    /**
     * Limit how many Programs to update.
     */
    limit?: number
  }

  /**
   * Program updateManyAndReturn
   */
  export type ProgramUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Program
     */
    select?: ProgramSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Program
     */
    omit?: ProgramOmit<ExtArgs> | null
    /**
     * The data used to update Programs.
     */
    data: XOR<ProgramUpdateManyMutationInput, ProgramUncheckedUpdateManyInput>
    /**
     * Filter which Programs to update
     */
    where?: ProgramWhereInput
    /**
     * Limit how many Programs to update.
     */
    limit?: number
  }

  /**
   * Program upsert
   */
  export type ProgramUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Program
     */
    select?: ProgramSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Program
     */
    omit?: ProgramOmit<ExtArgs> | null
    /**
     * The filter to search for the Program to update in case it exists.
     */
    where: ProgramWhereUniqueInput
    /**
     * In case the Program found by the `where` argument doesn't exist, create a new Program with this data.
     */
    create: XOR<ProgramCreateInput, ProgramUncheckedCreateInput>
    /**
     * In case the Program was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProgramUpdateInput, ProgramUncheckedUpdateInput>
  }

  /**
   * Program delete
   */
  export type ProgramDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Program
     */
    select?: ProgramSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Program
     */
    omit?: ProgramOmit<ExtArgs> | null
    /**
     * Filter which Program to delete.
     */
    where: ProgramWhereUniqueInput
  }

  /**
   * Program deleteMany
   */
  export type ProgramDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Programs to delete
     */
    where?: ProgramWhereInput
    /**
     * Limit how many Programs to delete.
     */
    limit?: number
  }

  /**
   * Program without action
   */
  export type ProgramDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Program
     */
    select?: ProgramSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Program
     */
    omit?: ProgramOmit<ExtArgs> | null
  }


  /**
   * Model Customer
   */

  export type AggregateCustomer = {
    _count: CustomerCountAggregateOutputType | null
    _avg: CustomerAvgAggregateOutputType | null
    _sum: CustomerSumAggregateOutputType | null
    _min: CustomerMinAggregateOutputType | null
    _max: CustomerMaxAggregateOutputType | null
  }

  export type CustomerAvgAggregateOutputType = {
    points: number | null
    lifetimePoints: number | null
    ordersCount: number | null
    totalSpent: Decimal | null
  }

  export type CustomerSumAggregateOutputType = {
    points: number | null
    lifetimePoints: number | null
    ordersCount: number | null
    totalSpent: Decimal | null
  }

  export type CustomerMinAggregateOutputType = {
    id: string | null
    firstName: string | null
    lastName: string | null
    email: string | null
    shop: string | null
    points: number | null
    lifetimePoints: number | null
    tier: string | null
    joinedAt: Date | null
    updatedAt: Date | null
    ordersCount: number | null
    totalSpent: Decimal | null
    birthday: string | null
  }

  export type CustomerMaxAggregateOutputType = {
    id: string | null
    firstName: string | null
    lastName: string | null
    email: string | null
    shop: string | null
    points: number | null
    lifetimePoints: number | null
    tier: string | null
    joinedAt: Date | null
    updatedAt: Date | null
    ordersCount: number | null
    totalSpent: Decimal | null
    birthday: string | null
  }

  export type CustomerCountAggregateOutputType = {
    id: number
    firstName: number
    lastName: number
    email: number
    shop: number
    points: number
    lifetimePoints: number
    tier: number
    joinedAt: number
    updatedAt: number
    ordersCount: number
    totalSpent: number
    birthday: number
    _all: number
  }


  export type CustomerAvgAggregateInputType = {
    points?: true
    lifetimePoints?: true
    ordersCount?: true
    totalSpent?: true
  }

  export type CustomerSumAggregateInputType = {
    points?: true
    lifetimePoints?: true
    ordersCount?: true
    totalSpent?: true
  }

  export type CustomerMinAggregateInputType = {
    id?: true
    firstName?: true
    lastName?: true
    email?: true
    shop?: true
    points?: true
    lifetimePoints?: true
    tier?: true
    joinedAt?: true
    updatedAt?: true
    ordersCount?: true
    totalSpent?: true
    birthday?: true
  }

  export type CustomerMaxAggregateInputType = {
    id?: true
    firstName?: true
    lastName?: true
    email?: true
    shop?: true
    points?: true
    lifetimePoints?: true
    tier?: true
    joinedAt?: true
    updatedAt?: true
    ordersCount?: true
    totalSpent?: true
    birthday?: true
  }

  export type CustomerCountAggregateInputType = {
    id?: true
    firstName?: true
    lastName?: true
    email?: true
    shop?: true
    points?: true
    lifetimePoints?: true
    tier?: true
    joinedAt?: true
    updatedAt?: true
    ordersCount?: true
    totalSpent?: true
    birthday?: true
    _all?: true
  }

  export type CustomerAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Customer to aggregate.
     */
    where?: CustomerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Customers to fetch.
     */
    orderBy?: CustomerOrderByWithRelationInput | CustomerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CustomerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Customers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Customers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Customers
    **/
    _count?: true | CustomerCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CustomerAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CustomerSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CustomerMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CustomerMaxAggregateInputType
  }

  export type GetCustomerAggregateType<T extends CustomerAggregateArgs> = {
        [P in keyof T & keyof AggregateCustomer]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCustomer[P]>
      : GetScalarType<T[P], AggregateCustomer[P]>
  }




  export type CustomerGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CustomerWhereInput
    orderBy?: CustomerOrderByWithAggregationInput | CustomerOrderByWithAggregationInput[]
    by: CustomerScalarFieldEnum[] | CustomerScalarFieldEnum
    having?: CustomerScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CustomerCountAggregateInputType | true
    _avg?: CustomerAvgAggregateInputType
    _sum?: CustomerSumAggregateInputType
    _min?: CustomerMinAggregateInputType
    _max?: CustomerMaxAggregateInputType
  }

  export type CustomerGroupByOutputType = {
    id: string
    firstName: string | null
    lastName: string | null
    email: string | null
    shop: string
    points: number
    lifetimePoints: number
    tier: string
    joinedAt: Date
    updatedAt: Date
    ordersCount: number
    totalSpent: Decimal
    birthday: string | null
    _count: CustomerCountAggregateOutputType | null
    _avg: CustomerAvgAggregateOutputType | null
    _sum: CustomerSumAggregateOutputType | null
    _min: CustomerMinAggregateOutputType | null
    _max: CustomerMaxAggregateOutputType | null
  }

  type GetCustomerGroupByPayload<T extends CustomerGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CustomerGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CustomerGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CustomerGroupByOutputType[P]>
            : GetScalarType<T[P], CustomerGroupByOutputType[P]>
        }
      >
    >


  export type CustomerSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    firstName?: boolean
    lastName?: boolean
    email?: boolean
    shop?: boolean
    points?: boolean
    lifetimePoints?: boolean
    tier?: boolean
    joinedAt?: boolean
    updatedAt?: boolean
    ordersCount?: boolean
    totalSpent?: boolean
    birthday?: boolean
    transactions?: boolean | Customer$transactionsArgs<ExtArgs>
    _count?: boolean | CustomerCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["customer"]>

  export type CustomerSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    firstName?: boolean
    lastName?: boolean
    email?: boolean
    shop?: boolean
    points?: boolean
    lifetimePoints?: boolean
    tier?: boolean
    joinedAt?: boolean
    updatedAt?: boolean
    ordersCount?: boolean
    totalSpent?: boolean
    birthday?: boolean
  }, ExtArgs["result"]["customer"]>

  export type CustomerSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    firstName?: boolean
    lastName?: boolean
    email?: boolean
    shop?: boolean
    points?: boolean
    lifetimePoints?: boolean
    tier?: boolean
    joinedAt?: boolean
    updatedAt?: boolean
    ordersCount?: boolean
    totalSpent?: boolean
    birthday?: boolean
  }, ExtArgs["result"]["customer"]>

  export type CustomerSelectScalar = {
    id?: boolean
    firstName?: boolean
    lastName?: boolean
    email?: boolean
    shop?: boolean
    points?: boolean
    lifetimePoints?: boolean
    tier?: boolean
    joinedAt?: boolean
    updatedAt?: boolean
    ordersCount?: boolean
    totalSpent?: boolean
    birthday?: boolean
  }

  export type CustomerOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "firstName" | "lastName" | "email" | "shop" | "points" | "lifetimePoints" | "tier" | "joinedAt" | "updatedAt" | "ordersCount" | "totalSpent" | "birthday", ExtArgs["result"]["customer"]>
  export type CustomerInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    transactions?: boolean | Customer$transactionsArgs<ExtArgs>
    _count?: boolean | CustomerCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CustomerIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type CustomerIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $CustomerPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Customer"
    objects: {
      transactions: Prisma.$PointTransactionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      firstName: string | null
      lastName: string | null
      email: string | null
      shop: string
      points: number
      lifetimePoints: number
      tier: string
      joinedAt: Date
      updatedAt: Date
      ordersCount: number
      totalSpent: Prisma.Decimal
      birthday: string | null
    }, ExtArgs["result"]["customer"]>
    composites: {}
  }

  type CustomerGetPayload<S extends boolean | null | undefined | CustomerDefaultArgs> = $Result.GetResult<Prisma.$CustomerPayload, S>

  type CustomerCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CustomerFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CustomerCountAggregateInputType | true
    }

  export interface CustomerDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Customer'], meta: { name: 'Customer' } }
    /**
     * Find zero or one Customer that matches the filter.
     * @param {CustomerFindUniqueArgs} args - Arguments to find a Customer
     * @example
     * // Get one Customer
     * const customer = await prisma.customer.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CustomerFindUniqueArgs>(args: SelectSubset<T, CustomerFindUniqueArgs<ExtArgs>>): Prisma__CustomerClient<$Result.GetResult<Prisma.$CustomerPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Customer that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CustomerFindUniqueOrThrowArgs} args - Arguments to find a Customer
     * @example
     * // Get one Customer
     * const customer = await prisma.customer.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CustomerFindUniqueOrThrowArgs>(args: SelectSubset<T, CustomerFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CustomerClient<$Result.GetResult<Prisma.$CustomerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Customer that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CustomerFindFirstArgs} args - Arguments to find a Customer
     * @example
     * // Get one Customer
     * const customer = await prisma.customer.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CustomerFindFirstArgs>(args?: SelectSubset<T, CustomerFindFirstArgs<ExtArgs>>): Prisma__CustomerClient<$Result.GetResult<Prisma.$CustomerPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Customer that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CustomerFindFirstOrThrowArgs} args - Arguments to find a Customer
     * @example
     * // Get one Customer
     * const customer = await prisma.customer.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CustomerFindFirstOrThrowArgs>(args?: SelectSubset<T, CustomerFindFirstOrThrowArgs<ExtArgs>>): Prisma__CustomerClient<$Result.GetResult<Prisma.$CustomerPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Customers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CustomerFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Customers
     * const customers = await prisma.customer.findMany()
     * 
     * // Get first 10 Customers
     * const customers = await prisma.customer.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const customerWithIdOnly = await prisma.customer.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CustomerFindManyArgs>(args?: SelectSubset<T, CustomerFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CustomerPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Customer.
     * @param {CustomerCreateArgs} args - Arguments to create a Customer.
     * @example
     * // Create one Customer
     * const Customer = await prisma.customer.create({
     *   data: {
     *     // ... data to create a Customer
     *   }
     * })
     * 
     */
    create<T extends CustomerCreateArgs>(args: SelectSubset<T, CustomerCreateArgs<ExtArgs>>): Prisma__CustomerClient<$Result.GetResult<Prisma.$CustomerPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Customers.
     * @param {CustomerCreateManyArgs} args - Arguments to create many Customers.
     * @example
     * // Create many Customers
     * const customer = await prisma.customer.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CustomerCreateManyArgs>(args?: SelectSubset<T, CustomerCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Customers and returns the data saved in the database.
     * @param {CustomerCreateManyAndReturnArgs} args - Arguments to create many Customers.
     * @example
     * // Create many Customers
     * const customer = await prisma.customer.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Customers and only return the `id`
     * const customerWithIdOnly = await prisma.customer.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CustomerCreateManyAndReturnArgs>(args?: SelectSubset<T, CustomerCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CustomerPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Customer.
     * @param {CustomerDeleteArgs} args - Arguments to delete one Customer.
     * @example
     * // Delete one Customer
     * const Customer = await prisma.customer.delete({
     *   where: {
     *     // ... filter to delete one Customer
     *   }
     * })
     * 
     */
    delete<T extends CustomerDeleteArgs>(args: SelectSubset<T, CustomerDeleteArgs<ExtArgs>>): Prisma__CustomerClient<$Result.GetResult<Prisma.$CustomerPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Customer.
     * @param {CustomerUpdateArgs} args - Arguments to update one Customer.
     * @example
     * // Update one Customer
     * const customer = await prisma.customer.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CustomerUpdateArgs>(args: SelectSubset<T, CustomerUpdateArgs<ExtArgs>>): Prisma__CustomerClient<$Result.GetResult<Prisma.$CustomerPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Customers.
     * @param {CustomerDeleteManyArgs} args - Arguments to filter Customers to delete.
     * @example
     * // Delete a few Customers
     * const { count } = await prisma.customer.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CustomerDeleteManyArgs>(args?: SelectSubset<T, CustomerDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Customers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CustomerUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Customers
     * const customer = await prisma.customer.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CustomerUpdateManyArgs>(args: SelectSubset<T, CustomerUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Customers and returns the data updated in the database.
     * @param {CustomerUpdateManyAndReturnArgs} args - Arguments to update many Customers.
     * @example
     * // Update many Customers
     * const customer = await prisma.customer.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Customers and only return the `id`
     * const customerWithIdOnly = await prisma.customer.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CustomerUpdateManyAndReturnArgs>(args: SelectSubset<T, CustomerUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CustomerPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Customer.
     * @param {CustomerUpsertArgs} args - Arguments to update or create a Customer.
     * @example
     * // Update or create a Customer
     * const customer = await prisma.customer.upsert({
     *   create: {
     *     // ... data to create a Customer
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Customer we want to update
     *   }
     * })
     */
    upsert<T extends CustomerUpsertArgs>(args: SelectSubset<T, CustomerUpsertArgs<ExtArgs>>): Prisma__CustomerClient<$Result.GetResult<Prisma.$CustomerPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Customers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CustomerCountArgs} args - Arguments to filter Customers to count.
     * @example
     * // Count the number of Customers
     * const count = await prisma.customer.count({
     *   where: {
     *     // ... the filter for the Customers we want to count
     *   }
     * })
    **/
    count<T extends CustomerCountArgs>(
      args?: Subset<T, CustomerCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CustomerCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Customer.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CustomerAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CustomerAggregateArgs>(args: Subset<T, CustomerAggregateArgs>): Prisma.PrismaPromise<GetCustomerAggregateType<T>>

    /**
     * Group by Customer.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CustomerGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CustomerGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CustomerGroupByArgs['orderBy'] }
        : { orderBy?: CustomerGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CustomerGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCustomerGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Customer model
   */
  readonly fields: CustomerFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Customer.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CustomerClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    transactions<T extends Customer$transactionsArgs<ExtArgs> = {}>(args?: Subset<T, Customer$transactionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PointTransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Customer model
   */
  interface CustomerFieldRefs {
    readonly id: FieldRef<"Customer", 'String'>
    readonly firstName: FieldRef<"Customer", 'String'>
    readonly lastName: FieldRef<"Customer", 'String'>
    readonly email: FieldRef<"Customer", 'String'>
    readonly shop: FieldRef<"Customer", 'String'>
    readonly points: FieldRef<"Customer", 'Int'>
    readonly lifetimePoints: FieldRef<"Customer", 'Int'>
    readonly tier: FieldRef<"Customer", 'String'>
    readonly joinedAt: FieldRef<"Customer", 'DateTime'>
    readonly updatedAt: FieldRef<"Customer", 'DateTime'>
    readonly ordersCount: FieldRef<"Customer", 'Int'>
    readonly totalSpent: FieldRef<"Customer", 'Decimal'>
    readonly birthday: FieldRef<"Customer", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Customer findUnique
   */
  export type CustomerFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customer
     */
    select?: CustomerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Customer
     */
    omit?: CustomerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomerInclude<ExtArgs> | null
    /**
     * Filter, which Customer to fetch.
     */
    where: CustomerWhereUniqueInput
  }

  /**
   * Customer findUniqueOrThrow
   */
  export type CustomerFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customer
     */
    select?: CustomerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Customer
     */
    omit?: CustomerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomerInclude<ExtArgs> | null
    /**
     * Filter, which Customer to fetch.
     */
    where: CustomerWhereUniqueInput
  }

  /**
   * Customer findFirst
   */
  export type CustomerFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customer
     */
    select?: CustomerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Customer
     */
    omit?: CustomerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomerInclude<ExtArgs> | null
    /**
     * Filter, which Customer to fetch.
     */
    where?: CustomerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Customers to fetch.
     */
    orderBy?: CustomerOrderByWithRelationInput | CustomerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Customers.
     */
    cursor?: CustomerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Customers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Customers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Customers.
     */
    distinct?: CustomerScalarFieldEnum | CustomerScalarFieldEnum[]
  }

  /**
   * Customer findFirstOrThrow
   */
  export type CustomerFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customer
     */
    select?: CustomerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Customer
     */
    omit?: CustomerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomerInclude<ExtArgs> | null
    /**
     * Filter, which Customer to fetch.
     */
    where?: CustomerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Customers to fetch.
     */
    orderBy?: CustomerOrderByWithRelationInput | CustomerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Customers.
     */
    cursor?: CustomerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Customers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Customers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Customers.
     */
    distinct?: CustomerScalarFieldEnum | CustomerScalarFieldEnum[]
  }

  /**
   * Customer findMany
   */
  export type CustomerFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customer
     */
    select?: CustomerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Customer
     */
    omit?: CustomerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomerInclude<ExtArgs> | null
    /**
     * Filter, which Customers to fetch.
     */
    where?: CustomerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Customers to fetch.
     */
    orderBy?: CustomerOrderByWithRelationInput | CustomerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Customers.
     */
    cursor?: CustomerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Customers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Customers.
     */
    skip?: number
    distinct?: CustomerScalarFieldEnum | CustomerScalarFieldEnum[]
  }

  /**
   * Customer create
   */
  export type CustomerCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customer
     */
    select?: CustomerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Customer
     */
    omit?: CustomerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomerInclude<ExtArgs> | null
    /**
     * The data needed to create a Customer.
     */
    data: XOR<CustomerCreateInput, CustomerUncheckedCreateInput>
  }

  /**
   * Customer createMany
   */
  export type CustomerCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Customers.
     */
    data: CustomerCreateManyInput | CustomerCreateManyInput[]
  }

  /**
   * Customer createManyAndReturn
   */
  export type CustomerCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customer
     */
    select?: CustomerSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Customer
     */
    omit?: CustomerOmit<ExtArgs> | null
    /**
     * The data used to create many Customers.
     */
    data: CustomerCreateManyInput | CustomerCreateManyInput[]
  }

  /**
   * Customer update
   */
  export type CustomerUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customer
     */
    select?: CustomerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Customer
     */
    omit?: CustomerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomerInclude<ExtArgs> | null
    /**
     * The data needed to update a Customer.
     */
    data: XOR<CustomerUpdateInput, CustomerUncheckedUpdateInput>
    /**
     * Choose, which Customer to update.
     */
    where: CustomerWhereUniqueInput
  }

  /**
   * Customer updateMany
   */
  export type CustomerUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Customers.
     */
    data: XOR<CustomerUpdateManyMutationInput, CustomerUncheckedUpdateManyInput>
    /**
     * Filter which Customers to update
     */
    where?: CustomerWhereInput
    /**
     * Limit how many Customers to update.
     */
    limit?: number
  }

  /**
   * Customer updateManyAndReturn
   */
  export type CustomerUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customer
     */
    select?: CustomerSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Customer
     */
    omit?: CustomerOmit<ExtArgs> | null
    /**
     * The data used to update Customers.
     */
    data: XOR<CustomerUpdateManyMutationInput, CustomerUncheckedUpdateManyInput>
    /**
     * Filter which Customers to update
     */
    where?: CustomerWhereInput
    /**
     * Limit how many Customers to update.
     */
    limit?: number
  }

  /**
   * Customer upsert
   */
  export type CustomerUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customer
     */
    select?: CustomerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Customer
     */
    omit?: CustomerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomerInclude<ExtArgs> | null
    /**
     * The filter to search for the Customer to update in case it exists.
     */
    where: CustomerWhereUniqueInput
    /**
     * In case the Customer found by the `where` argument doesn't exist, create a new Customer with this data.
     */
    create: XOR<CustomerCreateInput, CustomerUncheckedCreateInput>
    /**
     * In case the Customer was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CustomerUpdateInput, CustomerUncheckedUpdateInput>
  }

  /**
   * Customer delete
   */
  export type CustomerDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customer
     */
    select?: CustomerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Customer
     */
    omit?: CustomerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomerInclude<ExtArgs> | null
    /**
     * Filter which Customer to delete.
     */
    where: CustomerWhereUniqueInput
  }

  /**
   * Customer deleteMany
   */
  export type CustomerDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Customers to delete
     */
    where?: CustomerWhereInput
    /**
     * Limit how many Customers to delete.
     */
    limit?: number
  }

  /**
   * Customer.transactions
   */
  export type Customer$transactionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PointTransaction
     */
    select?: PointTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PointTransaction
     */
    omit?: PointTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PointTransactionInclude<ExtArgs> | null
    where?: PointTransactionWhereInput
    orderBy?: PointTransactionOrderByWithRelationInput | PointTransactionOrderByWithRelationInput[]
    cursor?: PointTransactionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PointTransactionScalarFieldEnum | PointTransactionScalarFieldEnum[]
  }

  /**
   * Customer without action
   */
  export type CustomerDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Customer
     */
    select?: CustomerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Customer
     */
    omit?: CustomerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CustomerInclude<ExtArgs> | null
  }


  /**
   * Model PointTransaction
   */

  export type AggregatePointTransaction = {
    _count: PointTransactionCountAggregateOutputType | null
    _avg: PointTransactionAvgAggregateOutputType | null
    _sum: PointTransactionSumAggregateOutputType | null
    _min: PointTransactionMinAggregateOutputType | null
    _max: PointTransactionMaxAggregateOutputType | null
  }

  export type PointTransactionAvgAggregateOutputType = {
    id: number | null
    amount: number | null
  }

  export type PointTransactionSumAggregateOutputType = {
    id: number | null
    amount: number | null
  }

  export type PointTransactionMinAggregateOutputType = {
    id: number | null
    customerId: string | null
    shop: string | null
    amount: number | null
    type: string | null
    description: string | null
    createdAt: Date | null
    expiresAt: Date | null
  }

  export type PointTransactionMaxAggregateOutputType = {
    id: number | null
    customerId: string | null
    shop: string | null
    amount: number | null
    type: string | null
    description: string | null
    createdAt: Date | null
    expiresAt: Date | null
  }

  export type PointTransactionCountAggregateOutputType = {
    id: number
    customerId: number
    shop: number
    amount: number
    type: number
    description: number
    createdAt: number
    expiresAt: number
    _all: number
  }


  export type PointTransactionAvgAggregateInputType = {
    id?: true
    amount?: true
  }

  export type PointTransactionSumAggregateInputType = {
    id?: true
    amount?: true
  }

  export type PointTransactionMinAggregateInputType = {
    id?: true
    customerId?: true
    shop?: true
    amount?: true
    type?: true
    description?: true
    createdAt?: true
    expiresAt?: true
  }

  export type PointTransactionMaxAggregateInputType = {
    id?: true
    customerId?: true
    shop?: true
    amount?: true
    type?: true
    description?: true
    createdAt?: true
    expiresAt?: true
  }

  export type PointTransactionCountAggregateInputType = {
    id?: true
    customerId?: true
    shop?: true
    amount?: true
    type?: true
    description?: true
    createdAt?: true
    expiresAt?: true
    _all?: true
  }

  export type PointTransactionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PointTransaction to aggregate.
     */
    where?: PointTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PointTransactions to fetch.
     */
    orderBy?: PointTransactionOrderByWithRelationInput | PointTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PointTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PointTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PointTransactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PointTransactions
    **/
    _count?: true | PointTransactionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PointTransactionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PointTransactionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PointTransactionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PointTransactionMaxAggregateInputType
  }

  export type GetPointTransactionAggregateType<T extends PointTransactionAggregateArgs> = {
        [P in keyof T & keyof AggregatePointTransaction]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePointTransaction[P]>
      : GetScalarType<T[P], AggregatePointTransaction[P]>
  }




  export type PointTransactionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PointTransactionWhereInput
    orderBy?: PointTransactionOrderByWithAggregationInput | PointTransactionOrderByWithAggregationInput[]
    by: PointTransactionScalarFieldEnum[] | PointTransactionScalarFieldEnum
    having?: PointTransactionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PointTransactionCountAggregateInputType | true
    _avg?: PointTransactionAvgAggregateInputType
    _sum?: PointTransactionSumAggregateInputType
    _min?: PointTransactionMinAggregateInputType
    _max?: PointTransactionMaxAggregateInputType
  }

  export type PointTransactionGroupByOutputType = {
    id: number
    customerId: string
    shop: string
    amount: number
    type: string
    description: string | null
    createdAt: Date
    expiresAt: Date | null
    _count: PointTransactionCountAggregateOutputType | null
    _avg: PointTransactionAvgAggregateOutputType | null
    _sum: PointTransactionSumAggregateOutputType | null
    _min: PointTransactionMinAggregateOutputType | null
    _max: PointTransactionMaxAggregateOutputType | null
  }

  type GetPointTransactionGroupByPayload<T extends PointTransactionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PointTransactionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PointTransactionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PointTransactionGroupByOutputType[P]>
            : GetScalarType<T[P], PointTransactionGroupByOutputType[P]>
        }
      >
    >


  export type PointTransactionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    customerId?: boolean
    shop?: boolean
    amount?: boolean
    type?: boolean
    description?: boolean
    createdAt?: boolean
    expiresAt?: boolean
    customer?: boolean | CustomerDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["pointTransaction"]>

  export type PointTransactionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    customerId?: boolean
    shop?: boolean
    amount?: boolean
    type?: boolean
    description?: boolean
    createdAt?: boolean
    expiresAt?: boolean
    customer?: boolean | CustomerDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["pointTransaction"]>

  export type PointTransactionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    customerId?: boolean
    shop?: boolean
    amount?: boolean
    type?: boolean
    description?: boolean
    createdAt?: boolean
    expiresAt?: boolean
    customer?: boolean | CustomerDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["pointTransaction"]>

  export type PointTransactionSelectScalar = {
    id?: boolean
    customerId?: boolean
    shop?: boolean
    amount?: boolean
    type?: boolean
    description?: boolean
    createdAt?: boolean
    expiresAt?: boolean
  }

  export type PointTransactionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "customerId" | "shop" | "amount" | "type" | "description" | "createdAt" | "expiresAt", ExtArgs["result"]["pointTransaction"]>
  export type PointTransactionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    customer?: boolean | CustomerDefaultArgs<ExtArgs>
  }
  export type PointTransactionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    customer?: boolean | CustomerDefaultArgs<ExtArgs>
  }
  export type PointTransactionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    customer?: boolean | CustomerDefaultArgs<ExtArgs>
  }

  export type $PointTransactionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PointTransaction"
    objects: {
      customer: Prisma.$CustomerPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      customerId: string
      shop: string
      amount: number
      type: string
      description: string | null
      createdAt: Date
      expiresAt: Date | null
    }, ExtArgs["result"]["pointTransaction"]>
    composites: {}
  }

  type PointTransactionGetPayload<S extends boolean | null | undefined | PointTransactionDefaultArgs> = $Result.GetResult<Prisma.$PointTransactionPayload, S>

  type PointTransactionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PointTransactionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PointTransactionCountAggregateInputType | true
    }

  export interface PointTransactionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PointTransaction'], meta: { name: 'PointTransaction' } }
    /**
     * Find zero or one PointTransaction that matches the filter.
     * @param {PointTransactionFindUniqueArgs} args - Arguments to find a PointTransaction
     * @example
     * // Get one PointTransaction
     * const pointTransaction = await prisma.pointTransaction.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PointTransactionFindUniqueArgs>(args: SelectSubset<T, PointTransactionFindUniqueArgs<ExtArgs>>): Prisma__PointTransactionClient<$Result.GetResult<Prisma.$PointTransactionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PointTransaction that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PointTransactionFindUniqueOrThrowArgs} args - Arguments to find a PointTransaction
     * @example
     * // Get one PointTransaction
     * const pointTransaction = await prisma.pointTransaction.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PointTransactionFindUniqueOrThrowArgs>(args: SelectSubset<T, PointTransactionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PointTransactionClient<$Result.GetResult<Prisma.$PointTransactionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PointTransaction that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PointTransactionFindFirstArgs} args - Arguments to find a PointTransaction
     * @example
     * // Get one PointTransaction
     * const pointTransaction = await prisma.pointTransaction.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PointTransactionFindFirstArgs>(args?: SelectSubset<T, PointTransactionFindFirstArgs<ExtArgs>>): Prisma__PointTransactionClient<$Result.GetResult<Prisma.$PointTransactionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PointTransaction that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PointTransactionFindFirstOrThrowArgs} args - Arguments to find a PointTransaction
     * @example
     * // Get one PointTransaction
     * const pointTransaction = await prisma.pointTransaction.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PointTransactionFindFirstOrThrowArgs>(args?: SelectSubset<T, PointTransactionFindFirstOrThrowArgs<ExtArgs>>): Prisma__PointTransactionClient<$Result.GetResult<Prisma.$PointTransactionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PointTransactions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PointTransactionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PointTransactions
     * const pointTransactions = await prisma.pointTransaction.findMany()
     * 
     * // Get first 10 PointTransactions
     * const pointTransactions = await prisma.pointTransaction.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const pointTransactionWithIdOnly = await prisma.pointTransaction.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PointTransactionFindManyArgs>(args?: SelectSubset<T, PointTransactionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PointTransactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PointTransaction.
     * @param {PointTransactionCreateArgs} args - Arguments to create a PointTransaction.
     * @example
     * // Create one PointTransaction
     * const PointTransaction = await prisma.pointTransaction.create({
     *   data: {
     *     // ... data to create a PointTransaction
     *   }
     * })
     * 
     */
    create<T extends PointTransactionCreateArgs>(args: SelectSubset<T, PointTransactionCreateArgs<ExtArgs>>): Prisma__PointTransactionClient<$Result.GetResult<Prisma.$PointTransactionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PointTransactions.
     * @param {PointTransactionCreateManyArgs} args - Arguments to create many PointTransactions.
     * @example
     * // Create many PointTransactions
     * const pointTransaction = await prisma.pointTransaction.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PointTransactionCreateManyArgs>(args?: SelectSubset<T, PointTransactionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PointTransactions and returns the data saved in the database.
     * @param {PointTransactionCreateManyAndReturnArgs} args - Arguments to create many PointTransactions.
     * @example
     * // Create many PointTransactions
     * const pointTransaction = await prisma.pointTransaction.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PointTransactions and only return the `id`
     * const pointTransactionWithIdOnly = await prisma.pointTransaction.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PointTransactionCreateManyAndReturnArgs>(args?: SelectSubset<T, PointTransactionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PointTransactionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PointTransaction.
     * @param {PointTransactionDeleteArgs} args - Arguments to delete one PointTransaction.
     * @example
     * // Delete one PointTransaction
     * const PointTransaction = await prisma.pointTransaction.delete({
     *   where: {
     *     // ... filter to delete one PointTransaction
     *   }
     * })
     * 
     */
    delete<T extends PointTransactionDeleteArgs>(args: SelectSubset<T, PointTransactionDeleteArgs<ExtArgs>>): Prisma__PointTransactionClient<$Result.GetResult<Prisma.$PointTransactionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PointTransaction.
     * @param {PointTransactionUpdateArgs} args - Arguments to update one PointTransaction.
     * @example
     * // Update one PointTransaction
     * const pointTransaction = await prisma.pointTransaction.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PointTransactionUpdateArgs>(args: SelectSubset<T, PointTransactionUpdateArgs<ExtArgs>>): Prisma__PointTransactionClient<$Result.GetResult<Prisma.$PointTransactionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PointTransactions.
     * @param {PointTransactionDeleteManyArgs} args - Arguments to filter PointTransactions to delete.
     * @example
     * // Delete a few PointTransactions
     * const { count } = await prisma.pointTransaction.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PointTransactionDeleteManyArgs>(args?: SelectSubset<T, PointTransactionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PointTransactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PointTransactionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PointTransactions
     * const pointTransaction = await prisma.pointTransaction.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PointTransactionUpdateManyArgs>(args: SelectSubset<T, PointTransactionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PointTransactions and returns the data updated in the database.
     * @param {PointTransactionUpdateManyAndReturnArgs} args - Arguments to update many PointTransactions.
     * @example
     * // Update many PointTransactions
     * const pointTransaction = await prisma.pointTransaction.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PointTransactions and only return the `id`
     * const pointTransactionWithIdOnly = await prisma.pointTransaction.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PointTransactionUpdateManyAndReturnArgs>(args: SelectSubset<T, PointTransactionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PointTransactionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PointTransaction.
     * @param {PointTransactionUpsertArgs} args - Arguments to update or create a PointTransaction.
     * @example
     * // Update or create a PointTransaction
     * const pointTransaction = await prisma.pointTransaction.upsert({
     *   create: {
     *     // ... data to create a PointTransaction
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PointTransaction we want to update
     *   }
     * })
     */
    upsert<T extends PointTransactionUpsertArgs>(args: SelectSubset<T, PointTransactionUpsertArgs<ExtArgs>>): Prisma__PointTransactionClient<$Result.GetResult<Prisma.$PointTransactionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PointTransactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PointTransactionCountArgs} args - Arguments to filter PointTransactions to count.
     * @example
     * // Count the number of PointTransactions
     * const count = await prisma.pointTransaction.count({
     *   where: {
     *     // ... the filter for the PointTransactions we want to count
     *   }
     * })
    **/
    count<T extends PointTransactionCountArgs>(
      args?: Subset<T, PointTransactionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PointTransactionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PointTransaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PointTransactionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PointTransactionAggregateArgs>(args: Subset<T, PointTransactionAggregateArgs>): Prisma.PrismaPromise<GetPointTransactionAggregateType<T>>

    /**
     * Group by PointTransaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PointTransactionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PointTransactionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PointTransactionGroupByArgs['orderBy'] }
        : { orderBy?: PointTransactionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PointTransactionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPointTransactionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PointTransaction model
   */
  readonly fields: PointTransactionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PointTransaction.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PointTransactionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    customer<T extends CustomerDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CustomerDefaultArgs<ExtArgs>>): Prisma__CustomerClient<$Result.GetResult<Prisma.$CustomerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PointTransaction model
   */
  interface PointTransactionFieldRefs {
    readonly id: FieldRef<"PointTransaction", 'Int'>
    readonly customerId: FieldRef<"PointTransaction", 'String'>
    readonly shop: FieldRef<"PointTransaction", 'String'>
    readonly amount: FieldRef<"PointTransaction", 'Int'>
    readonly type: FieldRef<"PointTransaction", 'String'>
    readonly description: FieldRef<"PointTransaction", 'String'>
    readonly createdAt: FieldRef<"PointTransaction", 'DateTime'>
    readonly expiresAt: FieldRef<"PointTransaction", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PointTransaction findUnique
   */
  export type PointTransactionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PointTransaction
     */
    select?: PointTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PointTransaction
     */
    omit?: PointTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PointTransactionInclude<ExtArgs> | null
    /**
     * Filter, which PointTransaction to fetch.
     */
    where: PointTransactionWhereUniqueInput
  }

  /**
   * PointTransaction findUniqueOrThrow
   */
  export type PointTransactionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PointTransaction
     */
    select?: PointTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PointTransaction
     */
    omit?: PointTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PointTransactionInclude<ExtArgs> | null
    /**
     * Filter, which PointTransaction to fetch.
     */
    where: PointTransactionWhereUniqueInput
  }

  /**
   * PointTransaction findFirst
   */
  export type PointTransactionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PointTransaction
     */
    select?: PointTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PointTransaction
     */
    omit?: PointTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PointTransactionInclude<ExtArgs> | null
    /**
     * Filter, which PointTransaction to fetch.
     */
    where?: PointTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PointTransactions to fetch.
     */
    orderBy?: PointTransactionOrderByWithRelationInput | PointTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PointTransactions.
     */
    cursor?: PointTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PointTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PointTransactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PointTransactions.
     */
    distinct?: PointTransactionScalarFieldEnum | PointTransactionScalarFieldEnum[]
  }

  /**
   * PointTransaction findFirstOrThrow
   */
  export type PointTransactionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PointTransaction
     */
    select?: PointTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PointTransaction
     */
    omit?: PointTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PointTransactionInclude<ExtArgs> | null
    /**
     * Filter, which PointTransaction to fetch.
     */
    where?: PointTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PointTransactions to fetch.
     */
    orderBy?: PointTransactionOrderByWithRelationInput | PointTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PointTransactions.
     */
    cursor?: PointTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PointTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PointTransactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PointTransactions.
     */
    distinct?: PointTransactionScalarFieldEnum | PointTransactionScalarFieldEnum[]
  }

  /**
   * PointTransaction findMany
   */
  export type PointTransactionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PointTransaction
     */
    select?: PointTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PointTransaction
     */
    omit?: PointTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PointTransactionInclude<ExtArgs> | null
    /**
     * Filter, which PointTransactions to fetch.
     */
    where?: PointTransactionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PointTransactions to fetch.
     */
    orderBy?: PointTransactionOrderByWithRelationInput | PointTransactionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PointTransactions.
     */
    cursor?: PointTransactionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PointTransactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PointTransactions.
     */
    skip?: number
    distinct?: PointTransactionScalarFieldEnum | PointTransactionScalarFieldEnum[]
  }

  /**
   * PointTransaction create
   */
  export type PointTransactionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PointTransaction
     */
    select?: PointTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PointTransaction
     */
    omit?: PointTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PointTransactionInclude<ExtArgs> | null
    /**
     * The data needed to create a PointTransaction.
     */
    data: XOR<PointTransactionCreateInput, PointTransactionUncheckedCreateInput>
  }

  /**
   * PointTransaction createMany
   */
  export type PointTransactionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PointTransactions.
     */
    data: PointTransactionCreateManyInput | PointTransactionCreateManyInput[]
  }

  /**
   * PointTransaction createManyAndReturn
   */
  export type PointTransactionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PointTransaction
     */
    select?: PointTransactionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PointTransaction
     */
    omit?: PointTransactionOmit<ExtArgs> | null
    /**
     * The data used to create many PointTransactions.
     */
    data: PointTransactionCreateManyInput | PointTransactionCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PointTransactionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PointTransaction update
   */
  export type PointTransactionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PointTransaction
     */
    select?: PointTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PointTransaction
     */
    omit?: PointTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PointTransactionInclude<ExtArgs> | null
    /**
     * The data needed to update a PointTransaction.
     */
    data: XOR<PointTransactionUpdateInput, PointTransactionUncheckedUpdateInput>
    /**
     * Choose, which PointTransaction to update.
     */
    where: PointTransactionWhereUniqueInput
  }

  /**
   * PointTransaction updateMany
   */
  export type PointTransactionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PointTransactions.
     */
    data: XOR<PointTransactionUpdateManyMutationInput, PointTransactionUncheckedUpdateManyInput>
    /**
     * Filter which PointTransactions to update
     */
    where?: PointTransactionWhereInput
    /**
     * Limit how many PointTransactions to update.
     */
    limit?: number
  }

  /**
   * PointTransaction updateManyAndReturn
   */
  export type PointTransactionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PointTransaction
     */
    select?: PointTransactionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PointTransaction
     */
    omit?: PointTransactionOmit<ExtArgs> | null
    /**
     * The data used to update PointTransactions.
     */
    data: XOR<PointTransactionUpdateManyMutationInput, PointTransactionUncheckedUpdateManyInput>
    /**
     * Filter which PointTransactions to update
     */
    where?: PointTransactionWhereInput
    /**
     * Limit how many PointTransactions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PointTransactionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * PointTransaction upsert
   */
  export type PointTransactionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PointTransaction
     */
    select?: PointTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PointTransaction
     */
    omit?: PointTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PointTransactionInclude<ExtArgs> | null
    /**
     * The filter to search for the PointTransaction to update in case it exists.
     */
    where: PointTransactionWhereUniqueInput
    /**
     * In case the PointTransaction found by the `where` argument doesn't exist, create a new PointTransaction with this data.
     */
    create: XOR<PointTransactionCreateInput, PointTransactionUncheckedCreateInput>
    /**
     * In case the PointTransaction was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PointTransactionUpdateInput, PointTransactionUncheckedUpdateInput>
  }

  /**
   * PointTransaction delete
   */
  export type PointTransactionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PointTransaction
     */
    select?: PointTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PointTransaction
     */
    omit?: PointTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PointTransactionInclude<ExtArgs> | null
    /**
     * Filter which PointTransaction to delete.
     */
    where: PointTransactionWhereUniqueInput
  }

  /**
   * PointTransaction deleteMany
   */
  export type PointTransactionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PointTransactions to delete
     */
    where?: PointTransactionWhereInput
    /**
     * Limit how many PointTransactions to delete.
     */
    limit?: number
  }

  /**
   * PointTransaction without action
   */
  export type PointTransactionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PointTransaction
     */
    select?: PointTransactionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PointTransaction
     */
    omit?: PointTransactionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PointTransactionInclude<ExtArgs> | null
  }


  /**
   * Model ProgramSetting
   */

  export type AggregateProgramSetting = {
    _count: ProgramSettingCountAggregateOutputType | null
    _avg: ProgramSettingAvgAggregateOutputType | null
    _sum: ProgramSettingSumAggregateOutputType | null
    _min: ProgramSettingMinAggregateOutputType | null
    _max: ProgramSettingMaxAggregateOutputType | null
  }

  export type ProgramSettingAvgAggregateOutputType = {
    id: number | null
    pointExpiryMonths: number | null
    maxPointsPerCustomer: number | null
  }

  export type ProgramSettingSumAggregateOutputType = {
    id: number | null
    pointExpiryMonths: number | null
    maxPointsPerCustomer: number | null
  }

  export type ProgramSettingMinAggregateOutputType = {
    id: number | null
    shop: string | null
    pointsName: string | null
    discountCodePrefix: string | null
    pointExpiry: string | null
    pointExpiryMonths: number | null
    excludeShipping: boolean | null
    excludeTaxes: boolean | null
    deductPoints: string | null
    excludedTags: string | null
    maxPointsPerCustomer: number | null
    waysToEarn: string | null
    waysToRedeem: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProgramSettingMaxAggregateOutputType = {
    id: number | null
    shop: string | null
    pointsName: string | null
    discountCodePrefix: string | null
    pointExpiry: string | null
    pointExpiryMonths: number | null
    excludeShipping: boolean | null
    excludeTaxes: boolean | null
    deductPoints: string | null
    excludedTags: string | null
    maxPointsPerCustomer: number | null
    waysToEarn: string | null
    waysToRedeem: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ProgramSettingCountAggregateOutputType = {
    id: number
    shop: number
    pointsName: number
    discountCodePrefix: number
    pointExpiry: number
    pointExpiryMonths: number
    excludeShipping: number
    excludeTaxes: number
    deductPoints: number
    excludedTags: number
    maxPointsPerCustomer: number
    waysToEarn: number
    waysToRedeem: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ProgramSettingAvgAggregateInputType = {
    id?: true
    pointExpiryMonths?: true
    maxPointsPerCustomer?: true
  }

  export type ProgramSettingSumAggregateInputType = {
    id?: true
    pointExpiryMonths?: true
    maxPointsPerCustomer?: true
  }

  export type ProgramSettingMinAggregateInputType = {
    id?: true
    shop?: true
    pointsName?: true
    discountCodePrefix?: true
    pointExpiry?: true
    pointExpiryMonths?: true
    excludeShipping?: true
    excludeTaxes?: true
    deductPoints?: true
    excludedTags?: true
    maxPointsPerCustomer?: true
    waysToEarn?: true
    waysToRedeem?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProgramSettingMaxAggregateInputType = {
    id?: true
    shop?: true
    pointsName?: true
    discountCodePrefix?: true
    pointExpiry?: true
    pointExpiryMonths?: true
    excludeShipping?: true
    excludeTaxes?: true
    deductPoints?: true
    excludedTags?: true
    maxPointsPerCustomer?: true
    waysToEarn?: true
    waysToRedeem?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ProgramSettingCountAggregateInputType = {
    id?: true
    shop?: true
    pointsName?: true
    discountCodePrefix?: true
    pointExpiry?: true
    pointExpiryMonths?: true
    excludeShipping?: true
    excludeTaxes?: true
    deductPoints?: true
    excludedTags?: true
    maxPointsPerCustomer?: true
    waysToEarn?: true
    waysToRedeem?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ProgramSettingAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProgramSetting to aggregate.
     */
    where?: ProgramSettingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProgramSettings to fetch.
     */
    orderBy?: ProgramSettingOrderByWithRelationInput | ProgramSettingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProgramSettingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProgramSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProgramSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ProgramSettings
    **/
    _count?: true | ProgramSettingCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProgramSettingAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProgramSettingSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProgramSettingMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProgramSettingMaxAggregateInputType
  }

  export type GetProgramSettingAggregateType<T extends ProgramSettingAggregateArgs> = {
        [P in keyof T & keyof AggregateProgramSetting]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProgramSetting[P]>
      : GetScalarType<T[P], AggregateProgramSetting[P]>
  }




  export type ProgramSettingGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProgramSettingWhereInput
    orderBy?: ProgramSettingOrderByWithAggregationInput | ProgramSettingOrderByWithAggregationInput[]
    by: ProgramSettingScalarFieldEnum[] | ProgramSettingScalarFieldEnum
    having?: ProgramSettingScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProgramSettingCountAggregateInputType | true
    _avg?: ProgramSettingAvgAggregateInputType
    _sum?: ProgramSettingSumAggregateInputType
    _min?: ProgramSettingMinAggregateInputType
    _max?: ProgramSettingMaxAggregateInputType
  }

  export type ProgramSettingGroupByOutputType = {
    id: number
    shop: string
    pointsName: string
    discountCodePrefix: string
    pointExpiry: string
    pointExpiryMonths: number | null
    excludeShipping: boolean
    excludeTaxes: boolean
    deductPoints: string
    excludedTags: string | null
    maxPointsPerCustomer: number | null
    waysToEarn: string | null
    waysToRedeem: string | null
    createdAt: Date
    updatedAt: Date
    _count: ProgramSettingCountAggregateOutputType | null
    _avg: ProgramSettingAvgAggregateOutputType | null
    _sum: ProgramSettingSumAggregateOutputType | null
    _min: ProgramSettingMinAggregateOutputType | null
    _max: ProgramSettingMaxAggregateOutputType | null
  }

  type GetProgramSettingGroupByPayload<T extends ProgramSettingGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProgramSettingGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProgramSettingGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProgramSettingGroupByOutputType[P]>
            : GetScalarType<T[P], ProgramSettingGroupByOutputType[P]>
        }
      >
    >


  export type ProgramSettingSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shop?: boolean
    pointsName?: boolean
    discountCodePrefix?: boolean
    pointExpiry?: boolean
    pointExpiryMonths?: boolean
    excludeShipping?: boolean
    excludeTaxes?: boolean
    deductPoints?: boolean
    excludedTags?: boolean
    maxPointsPerCustomer?: boolean
    waysToEarn?: boolean
    waysToRedeem?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["programSetting"]>

  export type ProgramSettingSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shop?: boolean
    pointsName?: boolean
    discountCodePrefix?: boolean
    pointExpiry?: boolean
    pointExpiryMonths?: boolean
    excludeShipping?: boolean
    excludeTaxes?: boolean
    deductPoints?: boolean
    excludedTags?: boolean
    maxPointsPerCustomer?: boolean
    waysToEarn?: boolean
    waysToRedeem?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["programSetting"]>

  export type ProgramSettingSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shop?: boolean
    pointsName?: boolean
    discountCodePrefix?: boolean
    pointExpiry?: boolean
    pointExpiryMonths?: boolean
    excludeShipping?: boolean
    excludeTaxes?: boolean
    deductPoints?: boolean
    excludedTags?: boolean
    maxPointsPerCustomer?: boolean
    waysToEarn?: boolean
    waysToRedeem?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["programSetting"]>

  export type ProgramSettingSelectScalar = {
    id?: boolean
    shop?: boolean
    pointsName?: boolean
    discountCodePrefix?: boolean
    pointExpiry?: boolean
    pointExpiryMonths?: boolean
    excludeShipping?: boolean
    excludeTaxes?: boolean
    deductPoints?: boolean
    excludedTags?: boolean
    maxPointsPerCustomer?: boolean
    waysToEarn?: boolean
    waysToRedeem?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ProgramSettingOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "shop" | "pointsName" | "discountCodePrefix" | "pointExpiry" | "pointExpiryMonths" | "excludeShipping" | "excludeTaxes" | "deductPoints" | "excludedTags" | "maxPointsPerCustomer" | "waysToEarn" | "waysToRedeem" | "createdAt" | "updatedAt", ExtArgs["result"]["programSetting"]>

  export type $ProgramSettingPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ProgramSetting"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      shop: string
      pointsName: string
      discountCodePrefix: string
      pointExpiry: string
      pointExpiryMonths: number | null
      excludeShipping: boolean
      excludeTaxes: boolean
      deductPoints: string
      excludedTags: string | null
      maxPointsPerCustomer: number | null
      waysToEarn: string | null
      waysToRedeem: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["programSetting"]>
    composites: {}
  }

  type ProgramSettingGetPayload<S extends boolean | null | undefined | ProgramSettingDefaultArgs> = $Result.GetResult<Prisma.$ProgramSettingPayload, S>

  type ProgramSettingCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProgramSettingFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProgramSettingCountAggregateInputType | true
    }

  export interface ProgramSettingDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ProgramSetting'], meta: { name: 'ProgramSetting' } }
    /**
     * Find zero or one ProgramSetting that matches the filter.
     * @param {ProgramSettingFindUniqueArgs} args - Arguments to find a ProgramSetting
     * @example
     * // Get one ProgramSetting
     * const programSetting = await prisma.programSetting.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProgramSettingFindUniqueArgs>(args: SelectSubset<T, ProgramSettingFindUniqueArgs<ExtArgs>>): Prisma__ProgramSettingClient<$Result.GetResult<Prisma.$ProgramSettingPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ProgramSetting that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProgramSettingFindUniqueOrThrowArgs} args - Arguments to find a ProgramSetting
     * @example
     * // Get one ProgramSetting
     * const programSetting = await prisma.programSetting.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProgramSettingFindUniqueOrThrowArgs>(args: SelectSubset<T, ProgramSettingFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProgramSettingClient<$Result.GetResult<Prisma.$ProgramSettingPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProgramSetting that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProgramSettingFindFirstArgs} args - Arguments to find a ProgramSetting
     * @example
     * // Get one ProgramSetting
     * const programSetting = await prisma.programSetting.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProgramSettingFindFirstArgs>(args?: SelectSubset<T, ProgramSettingFindFirstArgs<ExtArgs>>): Prisma__ProgramSettingClient<$Result.GetResult<Prisma.$ProgramSettingPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ProgramSetting that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProgramSettingFindFirstOrThrowArgs} args - Arguments to find a ProgramSetting
     * @example
     * // Get one ProgramSetting
     * const programSetting = await prisma.programSetting.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProgramSettingFindFirstOrThrowArgs>(args?: SelectSubset<T, ProgramSettingFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProgramSettingClient<$Result.GetResult<Prisma.$ProgramSettingPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ProgramSettings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProgramSettingFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ProgramSettings
     * const programSettings = await prisma.programSetting.findMany()
     * 
     * // Get first 10 ProgramSettings
     * const programSettings = await prisma.programSetting.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const programSettingWithIdOnly = await prisma.programSetting.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProgramSettingFindManyArgs>(args?: SelectSubset<T, ProgramSettingFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProgramSettingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ProgramSetting.
     * @param {ProgramSettingCreateArgs} args - Arguments to create a ProgramSetting.
     * @example
     * // Create one ProgramSetting
     * const ProgramSetting = await prisma.programSetting.create({
     *   data: {
     *     // ... data to create a ProgramSetting
     *   }
     * })
     * 
     */
    create<T extends ProgramSettingCreateArgs>(args: SelectSubset<T, ProgramSettingCreateArgs<ExtArgs>>): Prisma__ProgramSettingClient<$Result.GetResult<Prisma.$ProgramSettingPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ProgramSettings.
     * @param {ProgramSettingCreateManyArgs} args - Arguments to create many ProgramSettings.
     * @example
     * // Create many ProgramSettings
     * const programSetting = await prisma.programSetting.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProgramSettingCreateManyArgs>(args?: SelectSubset<T, ProgramSettingCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ProgramSettings and returns the data saved in the database.
     * @param {ProgramSettingCreateManyAndReturnArgs} args - Arguments to create many ProgramSettings.
     * @example
     * // Create many ProgramSettings
     * const programSetting = await prisma.programSetting.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ProgramSettings and only return the `id`
     * const programSettingWithIdOnly = await prisma.programSetting.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProgramSettingCreateManyAndReturnArgs>(args?: SelectSubset<T, ProgramSettingCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProgramSettingPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ProgramSetting.
     * @param {ProgramSettingDeleteArgs} args - Arguments to delete one ProgramSetting.
     * @example
     * // Delete one ProgramSetting
     * const ProgramSetting = await prisma.programSetting.delete({
     *   where: {
     *     // ... filter to delete one ProgramSetting
     *   }
     * })
     * 
     */
    delete<T extends ProgramSettingDeleteArgs>(args: SelectSubset<T, ProgramSettingDeleteArgs<ExtArgs>>): Prisma__ProgramSettingClient<$Result.GetResult<Prisma.$ProgramSettingPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ProgramSetting.
     * @param {ProgramSettingUpdateArgs} args - Arguments to update one ProgramSetting.
     * @example
     * // Update one ProgramSetting
     * const programSetting = await prisma.programSetting.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProgramSettingUpdateArgs>(args: SelectSubset<T, ProgramSettingUpdateArgs<ExtArgs>>): Prisma__ProgramSettingClient<$Result.GetResult<Prisma.$ProgramSettingPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ProgramSettings.
     * @param {ProgramSettingDeleteManyArgs} args - Arguments to filter ProgramSettings to delete.
     * @example
     * // Delete a few ProgramSettings
     * const { count } = await prisma.programSetting.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProgramSettingDeleteManyArgs>(args?: SelectSubset<T, ProgramSettingDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProgramSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProgramSettingUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ProgramSettings
     * const programSetting = await prisma.programSetting.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProgramSettingUpdateManyArgs>(args: SelectSubset<T, ProgramSettingUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ProgramSettings and returns the data updated in the database.
     * @param {ProgramSettingUpdateManyAndReturnArgs} args - Arguments to update many ProgramSettings.
     * @example
     * // Update many ProgramSettings
     * const programSetting = await prisma.programSetting.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ProgramSettings and only return the `id`
     * const programSettingWithIdOnly = await prisma.programSetting.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProgramSettingUpdateManyAndReturnArgs>(args: SelectSubset<T, ProgramSettingUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProgramSettingPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ProgramSetting.
     * @param {ProgramSettingUpsertArgs} args - Arguments to update or create a ProgramSetting.
     * @example
     * // Update or create a ProgramSetting
     * const programSetting = await prisma.programSetting.upsert({
     *   create: {
     *     // ... data to create a ProgramSetting
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ProgramSetting we want to update
     *   }
     * })
     */
    upsert<T extends ProgramSettingUpsertArgs>(args: SelectSubset<T, ProgramSettingUpsertArgs<ExtArgs>>): Prisma__ProgramSettingClient<$Result.GetResult<Prisma.$ProgramSettingPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ProgramSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProgramSettingCountArgs} args - Arguments to filter ProgramSettings to count.
     * @example
     * // Count the number of ProgramSettings
     * const count = await prisma.programSetting.count({
     *   where: {
     *     // ... the filter for the ProgramSettings we want to count
     *   }
     * })
    **/
    count<T extends ProgramSettingCountArgs>(
      args?: Subset<T, ProgramSettingCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProgramSettingCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ProgramSetting.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProgramSettingAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProgramSettingAggregateArgs>(args: Subset<T, ProgramSettingAggregateArgs>): Prisma.PrismaPromise<GetProgramSettingAggregateType<T>>

    /**
     * Group by ProgramSetting.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProgramSettingGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProgramSettingGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProgramSettingGroupByArgs['orderBy'] }
        : { orderBy?: ProgramSettingGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProgramSettingGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProgramSettingGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ProgramSetting model
   */
  readonly fields: ProgramSettingFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ProgramSetting.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProgramSettingClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ProgramSetting model
   */
  interface ProgramSettingFieldRefs {
    readonly id: FieldRef<"ProgramSetting", 'Int'>
    readonly shop: FieldRef<"ProgramSetting", 'String'>
    readonly pointsName: FieldRef<"ProgramSetting", 'String'>
    readonly discountCodePrefix: FieldRef<"ProgramSetting", 'String'>
    readonly pointExpiry: FieldRef<"ProgramSetting", 'String'>
    readonly pointExpiryMonths: FieldRef<"ProgramSetting", 'Int'>
    readonly excludeShipping: FieldRef<"ProgramSetting", 'Boolean'>
    readonly excludeTaxes: FieldRef<"ProgramSetting", 'Boolean'>
    readonly deductPoints: FieldRef<"ProgramSetting", 'String'>
    readonly excludedTags: FieldRef<"ProgramSetting", 'String'>
    readonly maxPointsPerCustomer: FieldRef<"ProgramSetting", 'Int'>
    readonly waysToEarn: FieldRef<"ProgramSetting", 'String'>
    readonly waysToRedeem: FieldRef<"ProgramSetting", 'String'>
    readonly createdAt: FieldRef<"ProgramSetting", 'DateTime'>
    readonly updatedAt: FieldRef<"ProgramSetting", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ProgramSetting findUnique
   */
  export type ProgramSettingFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProgramSetting
     */
    select?: ProgramSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProgramSetting
     */
    omit?: ProgramSettingOmit<ExtArgs> | null
    /**
     * Filter, which ProgramSetting to fetch.
     */
    where: ProgramSettingWhereUniqueInput
  }

  /**
   * ProgramSetting findUniqueOrThrow
   */
  export type ProgramSettingFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProgramSetting
     */
    select?: ProgramSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProgramSetting
     */
    omit?: ProgramSettingOmit<ExtArgs> | null
    /**
     * Filter, which ProgramSetting to fetch.
     */
    where: ProgramSettingWhereUniqueInput
  }

  /**
   * ProgramSetting findFirst
   */
  export type ProgramSettingFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProgramSetting
     */
    select?: ProgramSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProgramSetting
     */
    omit?: ProgramSettingOmit<ExtArgs> | null
    /**
     * Filter, which ProgramSetting to fetch.
     */
    where?: ProgramSettingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProgramSettings to fetch.
     */
    orderBy?: ProgramSettingOrderByWithRelationInput | ProgramSettingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProgramSettings.
     */
    cursor?: ProgramSettingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProgramSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProgramSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProgramSettings.
     */
    distinct?: ProgramSettingScalarFieldEnum | ProgramSettingScalarFieldEnum[]
  }

  /**
   * ProgramSetting findFirstOrThrow
   */
  export type ProgramSettingFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProgramSetting
     */
    select?: ProgramSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProgramSetting
     */
    omit?: ProgramSettingOmit<ExtArgs> | null
    /**
     * Filter, which ProgramSetting to fetch.
     */
    where?: ProgramSettingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProgramSettings to fetch.
     */
    orderBy?: ProgramSettingOrderByWithRelationInput | ProgramSettingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ProgramSettings.
     */
    cursor?: ProgramSettingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProgramSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProgramSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ProgramSettings.
     */
    distinct?: ProgramSettingScalarFieldEnum | ProgramSettingScalarFieldEnum[]
  }

  /**
   * ProgramSetting findMany
   */
  export type ProgramSettingFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProgramSetting
     */
    select?: ProgramSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProgramSetting
     */
    omit?: ProgramSettingOmit<ExtArgs> | null
    /**
     * Filter, which ProgramSettings to fetch.
     */
    where?: ProgramSettingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ProgramSettings to fetch.
     */
    orderBy?: ProgramSettingOrderByWithRelationInput | ProgramSettingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ProgramSettings.
     */
    cursor?: ProgramSettingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ProgramSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ProgramSettings.
     */
    skip?: number
    distinct?: ProgramSettingScalarFieldEnum | ProgramSettingScalarFieldEnum[]
  }

  /**
   * ProgramSetting create
   */
  export type ProgramSettingCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProgramSetting
     */
    select?: ProgramSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProgramSetting
     */
    omit?: ProgramSettingOmit<ExtArgs> | null
    /**
     * The data needed to create a ProgramSetting.
     */
    data: XOR<ProgramSettingCreateInput, ProgramSettingUncheckedCreateInput>
  }

  /**
   * ProgramSetting createMany
   */
  export type ProgramSettingCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ProgramSettings.
     */
    data: ProgramSettingCreateManyInput | ProgramSettingCreateManyInput[]
  }

  /**
   * ProgramSetting createManyAndReturn
   */
  export type ProgramSettingCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProgramSetting
     */
    select?: ProgramSettingSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProgramSetting
     */
    omit?: ProgramSettingOmit<ExtArgs> | null
    /**
     * The data used to create many ProgramSettings.
     */
    data: ProgramSettingCreateManyInput | ProgramSettingCreateManyInput[]
  }

  /**
   * ProgramSetting update
   */
  export type ProgramSettingUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProgramSetting
     */
    select?: ProgramSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProgramSetting
     */
    omit?: ProgramSettingOmit<ExtArgs> | null
    /**
     * The data needed to update a ProgramSetting.
     */
    data: XOR<ProgramSettingUpdateInput, ProgramSettingUncheckedUpdateInput>
    /**
     * Choose, which ProgramSetting to update.
     */
    where: ProgramSettingWhereUniqueInput
  }

  /**
   * ProgramSetting updateMany
   */
  export type ProgramSettingUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ProgramSettings.
     */
    data: XOR<ProgramSettingUpdateManyMutationInput, ProgramSettingUncheckedUpdateManyInput>
    /**
     * Filter which ProgramSettings to update
     */
    where?: ProgramSettingWhereInput
    /**
     * Limit how many ProgramSettings to update.
     */
    limit?: number
  }

  /**
   * ProgramSetting updateManyAndReturn
   */
  export type ProgramSettingUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProgramSetting
     */
    select?: ProgramSettingSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ProgramSetting
     */
    omit?: ProgramSettingOmit<ExtArgs> | null
    /**
     * The data used to update ProgramSettings.
     */
    data: XOR<ProgramSettingUpdateManyMutationInput, ProgramSettingUncheckedUpdateManyInput>
    /**
     * Filter which ProgramSettings to update
     */
    where?: ProgramSettingWhereInput
    /**
     * Limit how many ProgramSettings to update.
     */
    limit?: number
  }

  /**
   * ProgramSetting upsert
   */
  export type ProgramSettingUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProgramSetting
     */
    select?: ProgramSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProgramSetting
     */
    omit?: ProgramSettingOmit<ExtArgs> | null
    /**
     * The filter to search for the ProgramSetting to update in case it exists.
     */
    where: ProgramSettingWhereUniqueInput
    /**
     * In case the ProgramSetting found by the `where` argument doesn't exist, create a new ProgramSetting with this data.
     */
    create: XOR<ProgramSettingCreateInput, ProgramSettingUncheckedCreateInput>
    /**
     * In case the ProgramSetting was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProgramSettingUpdateInput, ProgramSettingUncheckedUpdateInput>
  }

  /**
   * ProgramSetting delete
   */
  export type ProgramSettingDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProgramSetting
     */
    select?: ProgramSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProgramSetting
     */
    omit?: ProgramSettingOmit<ExtArgs> | null
    /**
     * Filter which ProgramSetting to delete.
     */
    where: ProgramSettingWhereUniqueInput
  }

  /**
   * ProgramSetting deleteMany
   */
  export type ProgramSettingDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ProgramSettings to delete
     */
    where?: ProgramSettingWhereInput
    /**
     * Limit how many ProgramSettings to delete.
     */
    limit?: number
  }

  /**
   * ProgramSetting without action
   */
  export type ProgramSettingDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProgramSetting
     */
    select?: ProgramSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ProgramSetting
     */
    omit?: ProgramSettingOmit<ExtArgs> | null
  }


  /**
   * Model VipTier
   */

  export type AggregateVipTier = {
    _count: VipTierCountAggregateOutputType | null
    _avg: VipTierAvgAggregateOutputType | null
    _sum: VipTierSumAggregateOutputType | null
    _min: VipTierMinAggregateOutputType | null
    _max: VipTierMaxAggregateOutputType | null
  }

  export type VipTierAvgAggregateOutputType = {
    entryPoints: number | null
  }

  export type VipTierSumAggregateOutputType = {
    entryPoints: number | null
  }

  export type VipTierMinAggregateOutputType = {
    id: string | null
    shop: string | null
    name: string | null
    description: string | null
    entryPoints: number | null
    icon: string | null
    defaultIcon: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type VipTierMaxAggregateOutputType = {
    id: string | null
    shop: string | null
    name: string | null
    description: string | null
    entryPoints: number | null
    icon: string | null
    defaultIcon: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type VipTierCountAggregateOutputType = {
    id: number
    shop: number
    name: number
    description: number
    entryPoints: number
    icon: number
    defaultIcon: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type VipTierAvgAggregateInputType = {
    entryPoints?: true
  }

  export type VipTierSumAggregateInputType = {
    entryPoints?: true
  }

  export type VipTierMinAggregateInputType = {
    id?: true
    shop?: true
    name?: true
    description?: true
    entryPoints?: true
    icon?: true
    defaultIcon?: true
    createdAt?: true
    updatedAt?: true
  }

  export type VipTierMaxAggregateInputType = {
    id?: true
    shop?: true
    name?: true
    description?: true
    entryPoints?: true
    icon?: true
    defaultIcon?: true
    createdAt?: true
    updatedAt?: true
  }

  export type VipTierCountAggregateInputType = {
    id?: true
    shop?: true
    name?: true
    description?: true
    entryPoints?: true
    icon?: true
    defaultIcon?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type VipTierAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VipTier to aggregate.
     */
    where?: VipTierWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VipTiers to fetch.
     */
    orderBy?: VipTierOrderByWithRelationInput | VipTierOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VipTierWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VipTiers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VipTiers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned VipTiers
    **/
    _count?: true | VipTierCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: VipTierAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: VipTierSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VipTierMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VipTierMaxAggregateInputType
  }

  export type GetVipTierAggregateType<T extends VipTierAggregateArgs> = {
        [P in keyof T & keyof AggregateVipTier]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVipTier[P]>
      : GetScalarType<T[P], AggregateVipTier[P]>
  }




  export type VipTierGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VipTierWhereInput
    orderBy?: VipTierOrderByWithAggregationInput | VipTierOrderByWithAggregationInput[]
    by: VipTierScalarFieldEnum[] | VipTierScalarFieldEnum
    having?: VipTierScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VipTierCountAggregateInputType | true
    _avg?: VipTierAvgAggregateInputType
    _sum?: VipTierSumAggregateInputType
    _min?: VipTierMinAggregateInputType
    _max?: VipTierMaxAggregateInputType
  }

  export type VipTierGroupByOutputType = {
    id: string
    shop: string
    name: string
    description: string | null
    entryPoints: number
    icon: string | null
    defaultIcon: string | null
    createdAt: Date
    updatedAt: Date
    _count: VipTierCountAggregateOutputType | null
    _avg: VipTierAvgAggregateOutputType | null
    _sum: VipTierSumAggregateOutputType | null
    _min: VipTierMinAggregateOutputType | null
    _max: VipTierMaxAggregateOutputType | null
  }

  type GetVipTierGroupByPayload<T extends VipTierGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VipTierGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VipTierGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VipTierGroupByOutputType[P]>
            : GetScalarType<T[P], VipTierGroupByOutputType[P]>
        }
      >
    >


  export type VipTierSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shop?: boolean
    name?: boolean
    description?: boolean
    entryPoints?: boolean
    icon?: boolean
    defaultIcon?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    benefits?: boolean | VipTier$benefitsArgs<ExtArgs>
    _count?: boolean | VipTierCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["vipTier"]>

  export type VipTierSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shop?: boolean
    name?: boolean
    description?: boolean
    entryPoints?: boolean
    icon?: boolean
    defaultIcon?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["vipTier"]>

  export type VipTierSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shop?: boolean
    name?: boolean
    description?: boolean
    entryPoints?: boolean
    icon?: boolean
    defaultIcon?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["vipTier"]>

  export type VipTierSelectScalar = {
    id?: boolean
    shop?: boolean
    name?: boolean
    description?: boolean
    entryPoints?: boolean
    icon?: boolean
    defaultIcon?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type VipTierOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "shop" | "name" | "description" | "entryPoints" | "icon" | "defaultIcon" | "createdAt" | "updatedAt", ExtArgs["result"]["vipTier"]>
  export type VipTierInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    benefits?: boolean | VipTier$benefitsArgs<ExtArgs>
    _count?: boolean | VipTierCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type VipTierIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type VipTierIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $VipTierPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "VipTier"
    objects: {
      benefits: Prisma.$VipBenefitPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      shop: string
      name: string
      description: string | null
      entryPoints: number
      icon: string | null
      defaultIcon: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["vipTier"]>
    composites: {}
  }

  type VipTierGetPayload<S extends boolean | null | undefined | VipTierDefaultArgs> = $Result.GetResult<Prisma.$VipTierPayload, S>

  type VipTierCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<VipTierFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: VipTierCountAggregateInputType | true
    }

  export interface VipTierDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['VipTier'], meta: { name: 'VipTier' } }
    /**
     * Find zero or one VipTier that matches the filter.
     * @param {VipTierFindUniqueArgs} args - Arguments to find a VipTier
     * @example
     * // Get one VipTier
     * const vipTier = await prisma.vipTier.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VipTierFindUniqueArgs>(args: SelectSubset<T, VipTierFindUniqueArgs<ExtArgs>>): Prisma__VipTierClient<$Result.GetResult<Prisma.$VipTierPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one VipTier that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {VipTierFindUniqueOrThrowArgs} args - Arguments to find a VipTier
     * @example
     * // Get one VipTier
     * const vipTier = await prisma.vipTier.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VipTierFindUniqueOrThrowArgs>(args: SelectSubset<T, VipTierFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VipTierClient<$Result.GetResult<Prisma.$VipTierPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first VipTier that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VipTierFindFirstArgs} args - Arguments to find a VipTier
     * @example
     * // Get one VipTier
     * const vipTier = await prisma.vipTier.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VipTierFindFirstArgs>(args?: SelectSubset<T, VipTierFindFirstArgs<ExtArgs>>): Prisma__VipTierClient<$Result.GetResult<Prisma.$VipTierPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first VipTier that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VipTierFindFirstOrThrowArgs} args - Arguments to find a VipTier
     * @example
     * // Get one VipTier
     * const vipTier = await prisma.vipTier.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VipTierFindFirstOrThrowArgs>(args?: SelectSubset<T, VipTierFindFirstOrThrowArgs<ExtArgs>>): Prisma__VipTierClient<$Result.GetResult<Prisma.$VipTierPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more VipTiers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VipTierFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all VipTiers
     * const vipTiers = await prisma.vipTier.findMany()
     * 
     * // Get first 10 VipTiers
     * const vipTiers = await prisma.vipTier.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const vipTierWithIdOnly = await prisma.vipTier.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends VipTierFindManyArgs>(args?: SelectSubset<T, VipTierFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VipTierPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a VipTier.
     * @param {VipTierCreateArgs} args - Arguments to create a VipTier.
     * @example
     * // Create one VipTier
     * const VipTier = await prisma.vipTier.create({
     *   data: {
     *     // ... data to create a VipTier
     *   }
     * })
     * 
     */
    create<T extends VipTierCreateArgs>(args: SelectSubset<T, VipTierCreateArgs<ExtArgs>>): Prisma__VipTierClient<$Result.GetResult<Prisma.$VipTierPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many VipTiers.
     * @param {VipTierCreateManyArgs} args - Arguments to create many VipTiers.
     * @example
     * // Create many VipTiers
     * const vipTier = await prisma.vipTier.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VipTierCreateManyArgs>(args?: SelectSubset<T, VipTierCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many VipTiers and returns the data saved in the database.
     * @param {VipTierCreateManyAndReturnArgs} args - Arguments to create many VipTiers.
     * @example
     * // Create many VipTiers
     * const vipTier = await prisma.vipTier.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many VipTiers and only return the `id`
     * const vipTierWithIdOnly = await prisma.vipTier.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VipTierCreateManyAndReturnArgs>(args?: SelectSubset<T, VipTierCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VipTierPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a VipTier.
     * @param {VipTierDeleteArgs} args - Arguments to delete one VipTier.
     * @example
     * // Delete one VipTier
     * const VipTier = await prisma.vipTier.delete({
     *   where: {
     *     // ... filter to delete one VipTier
     *   }
     * })
     * 
     */
    delete<T extends VipTierDeleteArgs>(args: SelectSubset<T, VipTierDeleteArgs<ExtArgs>>): Prisma__VipTierClient<$Result.GetResult<Prisma.$VipTierPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one VipTier.
     * @param {VipTierUpdateArgs} args - Arguments to update one VipTier.
     * @example
     * // Update one VipTier
     * const vipTier = await prisma.vipTier.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VipTierUpdateArgs>(args: SelectSubset<T, VipTierUpdateArgs<ExtArgs>>): Prisma__VipTierClient<$Result.GetResult<Prisma.$VipTierPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more VipTiers.
     * @param {VipTierDeleteManyArgs} args - Arguments to filter VipTiers to delete.
     * @example
     * // Delete a few VipTiers
     * const { count } = await prisma.vipTier.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VipTierDeleteManyArgs>(args?: SelectSubset<T, VipTierDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VipTiers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VipTierUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many VipTiers
     * const vipTier = await prisma.vipTier.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VipTierUpdateManyArgs>(args: SelectSubset<T, VipTierUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VipTiers and returns the data updated in the database.
     * @param {VipTierUpdateManyAndReturnArgs} args - Arguments to update many VipTiers.
     * @example
     * // Update many VipTiers
     * const vipTier = await prisma.vipTier.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more VipTiers and only return the `id`
     * const vipTierWithIdOnly = await prisma.vipTier.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends VipTierUpdateManyAndReturnArgs>(args: SelectSubset<T, VipTierUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VipTierPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one VipTier.
     * @param {VipTierUpsertArgs} args - Arguments to update or create a VipTier.
     * @example
     * // Update or create a VipTier
     * const vipTier = await prisma.vipTier.upsert({
     *   create: {
     *     // ... data to create a VipTier
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the VipTier we want to update
     *   }
     * })
     */
    upsert<T extends VipTierUpsertArgs>(args: SelectSubset<T, VipTierUpsertArgs<ExtArgs>>): Prisma__VipTierClient<$Result.GetResult<Prisma.$VipTierPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of VipTiers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VipTierCountArgs} args - Arguments to filter VipTiers to count.
     * @example
     * // Count the number of VipTiers
     * const count = await prisma.vipTier.count({
     *   where: {
     *     // ... the filter for the VipTiers we want to count
     *   }
     * })
    **/
    count<T extends VipTierCountArgs>(
      args?: Subset<T, VipTierCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VipTierCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a VipTier.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VipTierAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends VipTierAggregateArgs>(args: Subset<T, VipTierAggregateArgs>): Prisma.PrismaPromise<GetVipTierAggregateType<T>>

    /**
     * Group by VipTier.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VipTierGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends VipTierGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VipTierGroupByArgs['orderBy'] }
        : { orderBy?: VipTierGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, VipTierGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVipTierGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the VipTier model
   */
  readonly fields: VipTierFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for VipTier.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VipTierClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    benefits<T extends VipTier$benefitsArgs<ExtArgs> = {}>(args?: Subset<T, VipTier$benefitsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VipBenefitPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the VipTier model
   */
  interface VipTierFieldRefs {
    readonly id: FieldRef<"VipTier", 'String'>
    readonly shop: FieldRef<"VipTier", 'String'>
    readonly name: FieldRef<"VipTier", 'String'>
    readonly description: FieldRef<"VipTier", 'String'>
    readonly entryPoints: FieldRef<"VipTier", 'Int'>
    readonly icon: FieldRef<"VipTier", 'String'>
    readonly defaultIcon: FieldRef<"VipTier", 'String'>
    readonly createdAt: FieldRef<"VipTier", 'DateTime'>
    readonly updatedAt: FieldRef<"VipTier", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * VipTier findUnique
   */
  export type VipTierFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VipTier
     */
    select?: VipTierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VipTier
     */
    omit?: VipTierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VipTierInclude<ExtArgs> | null
    /**
     * Filter, which VipTier to fetch.
     */
    where: VipTierWhereUniqueInput
  }

  /**
   * VipTier findUniqueOrThrow
   */
  export type VipTierFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VipTier
     */
    select?: VipTierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VipTier
     */
    omit?: VipTierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VipTierInclude<ExtArgs> | null
    /**
     * Filter, which VipTier to fetch.
     */
    where: VipTierWhereUniqueInput
  }

  /**
   * VipTier findFirst
   */
  export type VipTierFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VipTier
     */
    select?: VipTierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VipTier
     */
    omit?: VipTierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VipTierInclude<ExtArgs> | null
    /**
     * Filter, which VipTier to fetch.
     */
    where?: VipTierWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VipTiers to fetch.
     */
    orderBy?: VipTierOrderByWithRelationInput | VipTierOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VipTiers.
     */
    cursor?: VipTierWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VipTiers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VipTiers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VipTiers.
     */
    distinct?: VipTierScalarFieldEnum | VipTierScalarFieldEnum[]
  }

  /**
   * VipTier findFirstOrThrow
   */
  export type VipTierFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VipTier
     */
    select?: VipTierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VipTier
     */
    omit?: VipTierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VipTierInclude<ExtArgs> | null
    /**
     * Filter, which VipTier to fetch.
     */
    where?: VipTierWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VipTiers to fetch.
     */
    orderBy?: VipTierOrderByWithRelationInput | VipTierOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VipTiers.
     */
    cursor?: VipTierWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VipTiers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VipTiers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VipTiers.
     */
    distinct?: VipTierScalarFieldEnum | VipTierScalarFieldEnum[]
  }

  /**
   * VipTier findMany
   */
  export type VipTierFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VipTier
     */
    select?: VipTierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VipTier
     */
    omit?: VipTierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VipTierInclude<ExtArgs> | null
    /**
     * Filter, which VipTiers to fetch.
     */
    where?: VipTierWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VipTiers to fetch.
     */
    orderBy?: VipTierOrderByWithRelationInput | VipTierOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing VipTiers.
     */
    cursor?: VipTierWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VipTiers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VipTiers.
     */
    skip?: number
    distinct?: VipTierScalarFieldEnum | VipTierScalarFieldEnum[]
  }

  /**
   * VipTier create
   */
  export type VipTierCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VipTier
     */
    select?: VipTierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VipTier
     */
    omit?: VipTierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VipTierInclude<ExtArgs> | null
    /**
     * The data needed to create a VipTier.
     */
    data: XOR<VipTierCreateInput, VipTierUncheckedCreateInput>
  }

  /**
   * VipTier createMany
   */
  export type VipTierCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many VipTiers.
     */
    data: VipTierCreateManyInput | VipTierCreateManyInput[]
  }

  /**
   * VipTier createManyAndReturn
   */
  export type VipTierCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VipTier
     */
    select?: VipTierSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the VipTier
     */
    omit?: VipTierOmit<ExtArgs> | null
    /**
     * The data used to create many VipTiers.
     */
    data: VipTierCreateManyInput | VipTierCreateManyInput[]
  }

  /**
   * VipTier update
   */
  export type VipTierUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VipTier
     */
    select?: VipTierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VipTier
     */
    omit?: VipTierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VipTierInclude<ExtArgs> | null
    /**
     * The data needed to update a VipTier.
     */
    data: XOR<VipTierUpdateInput, VipTierUncheckedUpdateInput>
    /**
     * Choose, which VipTier to update.
     */
    where: VipTierWhereUniqueInput
  }

  /**
   * VipTier updateMany
   */
  export type VipTierUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update VipTiers.
     */
    data: XOR<VipTierUpdateManyMutationInput, VipTierUncheckedUpdateManyInput>
    /**
     * Filter which VipTiers to update
     */
    where?: VipTierWhereInput
    /**
     * Limit how many VipTiers to update.
     */
    limit?: number
  }

  /**
   * VipTier updateManyAndReturn
   */
  export type VipTierUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VipTier
     */
    select?: VipTierSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the VipTier
     */
    omit?: VipTierOmit<ExtArgs> | null
    /**
     * The data used to update VipTiers.
     */
    data: XOR<VipTierUpdateManyMutationInput, VipTierUncheckedUpdateManyInput>
    /**
     * Filter which VipTiers to update
     */
    where?: VipTierWhereInput
    /**
     * Limit how many VipTiers to update.
     */
    limit?: number
  }

  /**
   * VipTier upsert
   */
  export type VipTierUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VipTier
     */
    select?: VipTierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VipTier
     */
    omit?: VipTierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VipTierInclude<ExtArgs> | null
    /**
     * The filter to search for the VipTier to update in case it exists.
     */
    where: VipTierWhereUniqueInput
    /**
     * In case the VipTier found by the `where` argument doesn't exist, create a new VipTier with this data.
     */
    create: XOR<VipTierCreateInput, VipTierUncheckedCreateInput>
    /**
     * In case the VipTier was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VipTierUpdateInput, VipTierUncheckedUpdateInput>
  }

  /**
   * VipTier delete
   */
  export type VipTierDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VipTier
     */
    select?: VipTierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VipTier
     */
    omit?: VipTierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VipTierInclude<ExtArgs> | null
    /**
     * Filter which VipTier to delete.
     */
    where: VipTierWhereUniqueInput
  }

  /**
   * VipTier deleteMany
   */
  export type VipTierDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VipTiers to delete
     */
    where?: VipTierWhereInput
    /**
     * Limit how many VipTiers to delete.
     */
    limit?: number
  }

  /**
   * VipTier.benefits
   */
  export type VipTier$benefitsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VipBenefit
     */
    select?: VipBenefitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VipBenefit
     */
    omit?: VipBenefitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VipBenefitInclude<ExtArgs> | null
    where?: VipBenefitWhereInput
    orderBy?: VipBenefitOrderByWithRelationInput | VipBenefitOrderByWithRelationInput[]
    cursor?: VipBenefitWhereUniqueInput
    take?: number
    skip?: number
    distinct?: VipBenefitScalarFieldEnum | VipBenefitScalarFieldEnum[]
  }

  /**
   * VipTier without action
   */
  export type VipTierDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VipTier
     */
    select?: VipTierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VipTier
     */
    omit?: VipTierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VipTierInclude<ExtArgs> | null
  }


  /**
   * Model VipBenefit
   */

  export type AggregateVipBenefit = {
    _count: VipBenefitCountAggregateOutputType | null
    _min: VipBenefitMinAggregateOutputType | null
    _max: VipBenefitMaxAggregateOutputType | null
  }

  export type VipBenefitMinAggregateOutputType = {
    id: string | null
    tierId: string | null
    type: string | null
    value: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type VipBenefitMaxAggregateOutputType = {
    id: string | null
    tierId: string | null
    type: string | null
    value: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type VipBenefitCountAggregateOutputType = {
    id: number
    tierId: number
    type: number
    value: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type VipBenefitMinAggregateInputType = {
    id?: true
    tierId?: true
    type?: true
    value?: true
    createdAt?: true
    updatedAt?: true
  }

  export type VipBenefitMaxAggregateInputType = {
    id?: true
    tierId?: true
    type?: true
    value?: true
    createdAt?: true
    updatedAt?: true
  }

  export type VipBenefitCountAggregateInputType = {
    id?: true
    tierId?: true
    type?: true
    value?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type VipBenefitAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VipBenefit to aggregate.
     */
    where?: VipBenefitWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VipBenefits to fetch.
     */
    orderBy?: VipBenefitOrderByWithRelationInput | VipBenefitOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VipBenefitWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VipBenefits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VipBenefits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned VipBenefits
    **/
    _count?: true | VipBenefitCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VipBenefitMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VipBenefitMaxAggregateInputType
  }

  export type GetVipBenefitAggregateType<T extends VipBenefitAggregateArgs> = {
        [P in keyof T & keyof AggregateVipBenefit]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVipBenefit[P]>
      : GetScalarType<T[P], AggregateVipBenefit[P]>
  }




  export type VipBenefitGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VipBenefitWhereInput
    orderBy?: VipBenefitOrderByWithAggregationInput | VipBenefitOrderByWithAggregationInput[]
    by: VipBenefitScalarFieldEnum[] | VipBenefitScalarFieldEnum
    having?: VipBenefitScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VipBenefitCountAggregateInputType | true
    _min?: VipBenefitMinAggregateInputType
    _max?: VipBenefitMaxAggregateInputType
  }

  export type VipBenefitGroupByOutputType = {
    id: string
    tierId: string
    type: string
    value: string | null
    createdAt: Date
    updatedAt: Date
    _count: VipBenefitCountAggregateOutputType | null
    _min: VipBenefitMinAggregateOutputType | null
    _max: VipBenefitMaxAggregateOutputType | null
  }

  type GetVipBenefitGroupByPayload<T extends VipBenefitGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VipBenefitGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VipBenefitGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VipBenefitGroupByOutputType[P]>
            : GetScalarType<T[P], VipBenefitGroupByOutputType[P]>
        }
      >
    >


  export type VipBenefitSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tierId?: boolean
    type?: boolean
    value?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    tier?: boolean | VipTierDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["vipBenefit"]>

  export type VipBenefitSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tierId?: boolean
    type?: boolean
    value?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    tier?: boolean | VipTierDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["vipBenefit"]>

  export type VipBenefitSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tierId?: boolean
    type?: boolean
    value?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    tier?: boolean | VipTierDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["vipBenefit"]>

  export type VipBenefitSelectScalar = {
    id?: boolean
    tierId?: boolean
    type?: boolean
    value?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type VipBenefitOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "tierId" | "type" | "value" | "createdAt" | "updatedAt", ExtArgs["result"]["vipBenefit"]>
  export type VipBenefitInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tier?: boolean | VipTierDefaultArgs<ExtArgs>
  }
  export type VipBenefitIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tier?: boolean | VipTierDefaultArgs<ExtArgs>
  }
  export type VipBenefitIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    tier?: boolean | VipTierDefaultArgs<ExtArgs>
  }

  export type $VipBenefitPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "VipBenefit"
    objects: {
      tier: Prisma.$VipTierPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      tierId: string
      type: string
      value: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["vipBenefit"]>
    composites: {}
  }

  type VipBenefitGetPayload<S extends boolean | null | undefined | VipBenefitDefaultArgs> = $Result.GetResult<Prisma.$VipBenefitPayload, S>

  type VipBenefitCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<VipBenefitFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: VipBenefitCountAggregateInputType | true
    }

  export interface VipBenefitDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['VipBenefit'], meta: { name: 'VipBenefit' } }
    /**
     * Find zero or one VipBenefit that matches the filter.
     * @param {VipBenefitFindUniqueArgs} args - Arguments to find a VipBenefit
     * @example
     * // Get one VipBenefit
     * const vipBenefit = await prisma.vipBenefit.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VipBenefitFindUniqueArgs>(args: SelectSubset<T, VipBenefitFindUniqueArgs<ExtArgs>>): Prisma__VipBenefitClient<$Result.GetResult<Prisma.$VipBenefitPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one VipBenefit that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {VipBenefitFindUniqueOrThrowArgs} args - Arguments to find a VipBenefit
     * @example
     * // Get one VipBenefit
     * const vipBenefit = await prisma.vipBenefit.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VipBenefitFindUniqueOrThrowArgs>(args: SelectSubset<T, VipBenefitFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VipBenefitClient<$Result.GetResult<Prisma.$VipBenefitPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first VipBenefit that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VipBenefitFindFirstArgs} args - Arguments to find a VipBenefit
     * @example
     * // Get one VipBenefit
     * const vipBenefit = await prisma.vipBenefit.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VipBenefitFindFirstArgs>(args?: SelectSubset<T, VipBenefitFindFirstArgs<ExtArgs>>): Prisma__VipBenefitClient<$Result.GetResult<Prisma.$VipBenefitPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first VipBenefit that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VipBenefitFindFirstOrThrowArgs} args - Arguments to find a VipBenefit
     * @example
     * // Get one VipBenefit
     * const vipBenefit = await prisma.vipBenefit.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VipBenefitFindFirstOrThrowArgs>(args?: SelectSubset<T, VipBenefitFindFirstOrThrowArgs<ExtArgs>>): Prisma__VipBenefitClient<$Result.GetResult<Prisma.$VipBenefitPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more VipBenefits that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VipBenefitFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all VipBenefits
     * const vipBenefits = await prisma.vipBenefit.findMany()
     * 
     * // Get first 10 VipBenefits
     * const vipBenefits = await prisma.vipBenefit.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const vipBenefitWithIdOnly = await prisma.vipBenefit.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends VipBenefitFindManyArgs>(args?: SelectSubset<T, VipBenefitFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VipBenefitPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a VipBenefit.
     * @param {VipBenefitCreateArgs} args - Arguments to create a VipBenefit.
     * @example
     * // Create one VipBenefit
     * const VipBenefit = await prisma.vipBenefit.create({
     *   data: {
     *     // ... data to create a VipBenefit
     *   }
     * })
     * 
     */
    create<T extends VipBenefitCreateArgs>(args: SelectSubset<T, VipBenefitCreateArgs<ExtArgs>>): Prisma__VipBenefitClient<$Result.GetResult<Prisma.$VipBenefitPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many VipBenefits.
     * @param {VipBenefitCreateManyArgs} args - Arguments to create many VipBenefits.
     * @example
     * // Create many VipBenefits
     * const vipBenefit = await prisma.vipBenefit.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VipBenefitCreateManyArgs>(args?: SelectSubset<T, VipBenefitCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many VipBenefits and returns the data saved in the database.
     * @param {VipBenefitCreateManyAndReturnArgs} args - Arguments to create many VipBenefits.
     * @example
     * // Create many VipBenefits
     * const vipBenefit = await prisma.vipBenefit.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many VipBenefits and only return the `id`
     * const vipBenefitWithIdOnly = await prisma.vipBenefit.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VipBenefitCreateManyAndReturnArgs>(args?: SelectSubset<T, VipBenefitCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VipBenefitPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a VipBenefit.
     * @param {VipBenefitDeleteArgs} args - Arguments to delete one VipBenefit.
     * @example
     * // Delete one VipBenefit
     * const VipBenefit = await prisma.vipBenefit.delete({
     *   where: {
     *     // ... filter to delete one VipBenefit
     *   }
     * })
     * 
     */
    delete<T extends VipBenefitDeleteArgs>(args: SelectSubset<T, VipBenefitDeleteArgs<ExtArgs>>): Prisma__VipBenefitClient<$Result.GetResult<Prisma.$VipBenefitPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one VipBenefit.
     * @param {VipBenefitUpdateArgs} args - Arguments to update one VipBenefit.
     * @example
     * // Update one VipBenefit
     * const vipBenefit = await prisma.vipBenefit.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VipBenefitUpdateArgs>(args: SelectSubset<T, VipBenefitUpdateArgs<ExtArgs>>): Prisma__VipBenefitClient<$Result.GetResult<Prisma.$VipBenefitPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more VipBenefits.
     * @param {VipBenefitDeleteManyArgs} args - Arguments to filter VipBenefits to delete.
     * @example
     * // Delete a few VipBenefits
     * const { count } = await prisma.vipBenefit.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VipBenefitDeleteManyArgs>(args?: SelectSubset<T, VipBenefitDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VipBenefits.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VipBenefitUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many VipBenefits
     * const vipBenefit = await prisma.vipBenefit.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VipBenefitUpdateManyArgs>(args: SelectSubset<T, VipBenefitUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VipBenefits and returns the data updated in the database.
     * @param {VipBenefitUpdateManyAndReturnArgs} args - Arguments to update many VipBenefits.
     * @example
     * // Update many VipBenefits
     * const vipBenefit = await prisma.vipBenefit.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more VipBenefits and only return the `id`
     * const vipBenefitWithIdOnly = await prisma.vipBenefit.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends VipBenefitUpdateManyAndReturnArgs>(args: SelectSubset<T, VipBenefitUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VipBenefitPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one VipBenefit.
     * @param {VipBenefitUpsertArgs} args - Arguments to update or create a VipBenefit.
     * @example
     * // Update or create a VipBenefit
     * const vipBenefit = await prisma.vipBenefit.upsert({
     *   create: {
     *     // ... data to create a VipBenefit
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the VipBenefit we want to update
     *   }
     * })
     */
    upsert<T extends VipBenefitUpsertArgs>(args: SelectSubset<T, VipBenefitUpsertArgs<ExtArgs>>): Prisma__VipBenefitClient<$Result.GetResult<Prisma.$VipBenefitPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of VipBenefits.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VipBenefitCountArgs} args - Arguments to filter VipBenefits to count.
     * @example
     * // Count the number of VipBenefits
     * const count = await prisma.vipBenefit.count({
     *   where: {
     *     // ... the filter for the VipBenefits we want to count
     *   }
     * })
    **/
    count<T extends VipBenefitCountArgs>(
      args?: Subset<T, VipBenefitCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VipBenefitCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a VipBenefit.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VipBenefitAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends VipBenefitAggregateArgs>(args: Subset<T, VipBenefitAggregateArgs>): Prisma.PrismaPromise<GetVipBenefitAggregateType<T>>

    /**
     * Group by VipBenefit.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VipBenefitGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends VipBenefitGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VipBenefitGroupByArgs['orderBy'] }
        : { orderBy?: VipBenefitGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, VipBenefitGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVipBenefitGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the VipBenefit model
   */
  readonly fields: VipBenefitFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for VipBenefit.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VipBenefitClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    tier<T extends VipTierDefaultArgs<ExtArgs> = {}>(args?: Subset<T, VipTierDefaultArgs<ExtArgs>>): Prisma__VipTierClient<$Result.GetResult<Prisma.$VipTierPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the VipBenefit model
   */
  interface VipBenefitFieldRefs {
    readonly id: FieldRef<"VipBenefit", 'String'>
    readonly tierId: FieldRef<"VipBenefit", 'String'>
    readonly type: FieldRef<"VipBenefit", 'String'>
    readonly value: FieldRef<"VipBenefit", 'String'>
    readonly createdAt: FieldRef<"VipBenefit", 'DateTime'>
    readonly updatedAt: FieldRef<"VipBenefit", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * VipBenefit findUnique
   */
  export type VipBenefitFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VipBenefit
     */
    select?: VipBenefitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VipBenefit
     */
    omit?: VipBenefitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VipBenefitInclude<ExtArgs> | null
    /**
     * Filter, which VipBenefit to fetch.
     */
    where: VipBenefitWhereUniqueInput
  }

  /**
   * VipBenefit findUniqueOrThrow
   */
  export type VipBenefitFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VipBenefit
     */
    select?: VipBenefitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VipBenefit
     */
    omit?: VipBenefitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VipBenefitInclude<ExtArgs> | null
    /**
     * Filter, which VipBenefit to fetch.
     */
    where: VipBenefitWhereUniqueInput
  }

  /**
   * VipBenefit findFirst
   */
  export type VipBenefitFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VipBenefit
     */
    select?: VipBenefitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VipBenefit
     */
    omit?: VipBenefitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VipBenefitInclude<ExtArgs> | null
    /**
     * Filter, which VipBenefit to fetch.
     */
    where?: VipBenefitWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VipBenefits to fetch.
     */
    orderBy?: VipBenefitOrderByWithRelationInput | VipBenefitOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VipBenefits.
     */
    cursor?: VipBenefitWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VipBenefits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VipBenefits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VipBenefits.
     */
    distinct?: VipBenefitScalarFieldEnum | VipBenefitScalarFieldEnum[]
  }

  /**
   * VipBenefit findFirstOrThrow
   */
  export type VipBenefitFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VipBenefit
     */
    select?: VipBenefitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VipBenefit
     */
    omit?: VipBenefitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VipBenefitInclude<ExtArgs> | null
    /**
     * Filter, which VipBenefit to fetch.
     */
    where?: VipBenefitWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VipBenefits to fetch.
     */
    orderBy?: VipBenefitOrderByWithRelationInput | VipBenefitOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VipBenefits.
     */
    cursor?: VipBenefitWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VipBenefits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VipBenefits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VipBenefits.
     */
    distinct?: VipBenefitScalarFieldEnum | VipBenefitScalarFieldEnum[]
  }

  /**
   * VipBenefit findMany
   */
  export type VipBenefitFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VipBenefit
     */
    select?: VipBenefitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VipBenefit
     */
    omit?: VipBenefitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VipBenefitInclude<ExtArgs> | null
    /**
     * Filter, which VipBenefits to fetch.
     */
    where?: VipBenefitWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VipBenefits to fetch.
     */
    orderBy?: VipBenefitOrderByWithRelationInput | VipBenefitOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing VipBenefits.
     */
    cursor?: VipBenefitWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VipBenefits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VipBenefits.
     */
    skip?: number
    distinct?: VipBenefitScalarFieldEnum | VipBenefitScalarFieldEnum[]
  }

  /**
   * VipBenefit create
   */
  export type VipBenefitCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VipBenefit
     */
    select?: VipBenefitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VipBenefit
     */
    omit?: VipBenefitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VipBenefitInclude<ExtArgs> | null
    /**
     * The data needed to create a VipBenefit.
     */
    data: XOR<VipBenefitCreateInput, VipBenefitUncheckedCreateInput>
  }

  /**
   * VipBenefit createMany
   */
  export type VipBenefitCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many VipBenefits.
     */
    data: VipBenefitCreateManyInput | VipBenefitCreateManyInput[]
  }

  /**
   * VipBenefit createManyAndReturn
   */
  export type VipBenefitCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VipBenefit
     */
    select?: VipBenefitSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the VipBenefit
     */
    omit?: VipBenefitOmit<ExtArgs> | null
    /**
     * The data used to create many VipBenefits.
     */
    data: VipBenefitCreateManyInput | VipBenefitCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VipBenefitIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * VipBenefit update
   */
  export type VipBenefitUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VipBenefit
     */
    select?: VipBenefitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VipBenefit
     */
    omit?: VipBenefitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VipBenefitInclude<ExtArgs> | null
    /**
     * The data needed to update a VipBenefit.
     */
    data: XOR<VipBenefitUpdateInput, VipBenefitUncheckedUpdateInput>
    /**
     * Choose, which VipBenefit to update.
     */
    where: VipBenefitWhereUniqueInput
  }

  /**
   * VipBenefit updateMany
   */
  export type VipBenefitUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update VipBenefits.
     */
    data: XOR<VipBenefitUpdateManyMutationInput, VipBenefitUncheckedUpdateManyInput>
    /**
     * Filter which VipBenefits to update
     */
    where?: VipBenefitWhereInput
    /**
     * Limit how many VipBenefits to update.
     */
    limit?: number
  }

  /**
   * VipBenefit updateManyAndReturn
   */
  export type VipBenefitUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VipBenefit
     */
    select?: VipBenefitSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the VipBenefit
     */
    omit?: VipBenefitOmit<ExtArgs> | null
    /**
     * The data used to update VipBenefits.
     */
    data: XOR<VipBenefitUpdateManyMutationInput, VipBenefitUncheckedUpdateManyInput>
    /**
     * Filter which VipBenefits to update
     */
    where?: VipBenefitWhereInput
    /**
     * Limit how many VipBenefits to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VipBenefitIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * VipBenefit upsert
   */
  export type VipBenefitUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VipBenefit
     */
    select?: VipBenefitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VipBenefit
     */
    omit?: VipBenefitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VipBenefitInclude<ExtArgs> | null
    /**
     * The filter to search for the VipBenefit to update in case it exists.
     */
    where: VipBenefitWhereUniqueInput
    /**
     * In case the VipBenefit found by the `where` argument doesn't exist, create a new VipBenefit with this data.
     */
    create: XOR<VipBenefitCreateInput, VipBenefitUncheckedCreateInput>
    /**
     * In case the VipBenefit was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VipBenefitUpdateInput, VipBenefitUncheckedUpdateInput>
  }

  /**
   * VipBenefit delete
   */
  export type VipBenefitDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VipBenefit
     */
    select?: VipBenefitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VipBenefit
     */
    omit?: VipBenefitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VipBenefitInclude<ExtArgs> | null
    /**
     * Filter which VipBenefit to delete.
     */
    where: VipBenefitWhereUniqueInput
  }

  /**
   * VipBenefit deleteMany
   */
  export type VipBenefitDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VipBenefits to delete
     */
    where?: VipBenefitWhereInput
    /**
     * Limit how many VipBenefits to delete.
     */
    limit?: number
  }

  /**
   * VipBenefit without action
   */
  export type VipBenefitDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VipBenefit
     */
    select?: VipBenefitSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VipBenefit
     */
    omit?: VipBenefitOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VipBenefitInclude<ExtArgs> | null
  }


  /**
   * Model ReferralSetting
   */

  export type AggregateReferralSetting = {
    _count: ReferralSettingCountAggregateOutputType | null
    _avg: ReferralSettingAvgAggregateOutputType | null
    _sum: ReferralSettingSumAggregateOutputType | null
    _min: ReferralSettingMinAggregateOutputType | null
    _max: ReferralSettingMaxAggregateOutputType | null
  }

  export type ReferralSettingAvgAggregateOutputType = {
    id: number | null
  }

  export type ReferralSettingSumAggregateOutputType = {
    id: number | null
  }

  export type ReferralSettingMinAggregateOutputType = {
    id: number | null
    shop: string | null
    status: string | null
    friendReward: string | null
    referrerReward: string | null
    accountStatus: string | null
    shareFacebook: boolean | null
    shareTwitter: boolean | null
    shareEmail: boolean | null
    emailSubject: string | null
    shareMessage: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ReferralSettingMaxAggregateOutputType = {
    id: number | null
    shop: string | null
    status: string | null
    friendReward: string | null
    referrerReward: string | null
    accountStatus: string | null
    shareFacebook: boolean | null
    shareTwitter: boolean | null
    shareEmail: boolean | null
    emailSubject: string | null
    shareMessage: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ReferralSettingCountAggregateOutputType = {
    id: number
    shop: number
    status: number
    friendReward: number
    referrerReward: number
    accountStatus: number
    shareFacebook: number
    shareTwitter: number
    shareEmail: number
    emailSubject: number
    shareMessage: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ReferralSettingAvgAggregateInputType = {
    id?: true
  }

  export type ReferralSettingSumAggregateInputType = {
    id?: true
  }

  export type ReferralSettingMinAggregateInputType = {
    id?: true
    shop?: true
    status?: true
    friendReward?: true
    referrerReward?: true
    accountStatus?: true
    shareFacebook?: true
    shareTwitter?: true
    shareEmail?: true
    emailSubject?: true
    shareMessage?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ReferralSettingMaxAggregateInputType = {
    id?: true
    shop?: true
    status?: true
    friendReward?: true
    referrerReward?: true
    accountStatus?: true
    shareFacebook?: true
    shareTwitter?: true
    shareEmail?: true
    emailSubject?: true
    shareMessage?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ReferralSettingCountAggregateInputType = {
    id?: true
    shop?: true
    status?: true
    friendReward?: true
    referrerReward?: true
    accountStatus?: true
    shareFacebook?: true
    shareTwitter?: true
    shareEmail?: true
    emailSubject?: true
    shareMessage?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ReferralSettingAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ReferralSetting to aggregate.
     */
    where?: ReferralSettingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ReferralSettings to fetch.
     */
    orderBy?: ReferralSettingOrderByWithRelationInput | ReferralSettingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ReferralSettingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ReferralSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ReferralSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ReferralSettings
    **/
    _count?: true | ReferralSettingCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ReferralSettingAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ReferralSettingSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ReferralSettingMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ReferralSettingMaxAggregateInputType
  }

  export type GetReferralSettingAggregateType<T extends ReferralSettingAggregateArgs> = {
        [P in keyof T & keyof AggregateReferralSetting]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateReferralSetting[P]>
      : GetScalarType<T[P], AggregateReferralSetting[P]>
  }




  export type ReferralSettingGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ReferralSettingWhereInput
    orderBy?: ReferralSettingOrderByWithAggregationInput | ReferralSettingOrderByWithAggregationInput[]
    by: ReferralSettingScalarFieldEnum[] | ReferralSettingScalarFieldEnum
    having?: ReferralSettingScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ReferralSettingCountAggregateInputType | true
    _avg?: ReferralSettingAvgAggregateInputType
    _sum?: ReferralSettingSumAggregateInputType
    _min?: ReferralSettingMinAggregateInputType
    _max?: ReferralSettingMaxAggregateInputType
  }

  export type ReferralSettingGroupByOutputType = {
    id: number
    shop: string
    status: string
    friendReward: string | null
    referrerReward: string | null
    accountStatus: string
    shareFacebook: boolean
    shareTwitter: boolean
    shareEmail: boolean
    emailSubject: string | null
    shareMessage: string | null
    createdAt: Date
    updatedAt: Date
    _count: ReferralSettingCountAggregateOutputType | null
    _avg: ReferralSettingAvgAggregateOutputType | null
    _sum: ReferralSettingSumAggregateOutputType | null
    _min: ReferralSettingMinAggregateOutputType | null
    _max: ReferralSettingMaxAggregateOutputType | null
  }

  type GetReferralSettingGroupByPayload<T extends ReferralSettingGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ReferralSettingGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ReferralSettingGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ReferralSettingGroupByOutputType[P]>
            : GetScalarType<T[P], ReferralSettingGroupByOutputType[P]>
        }
      >
    >


  export type ReferralSettingSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shop?: boolean
    status?: boolean
    friendReward?: boolean
    referrerReward?: boolean
    accountStatus?: boolean
    shareFacebook?: boolean
    shareTwitter?: boolean
    shareEmail?: boolean
    emailSubject?: boolean
    shareMessage?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["referralSetting"]>

  export type ReferralSettingSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shop?: boolean
    status?: boolean
    friendReward?: boolean
    referrerReward?: boolean
    accountStatus?: boolean
    shareFacebook?: boolean
    shareTwitter?: boolean
    shareEmail?: boolean
    emailSubject?: boolean
    shareMessage?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["referralSetting"]>

  export type ReferralSettingSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shop?: boolean
    status?: boolean
    friendReward?: boolean
    referrerReward?: boolean
    accountStatus?: boolean
    shareFacebook?: boolean
    shareTwitter?: boolean
    shareEmail?: boolean
    emailSubject?: boolean
    shareMessage?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["referralSetting"]>

  export type ReferralSettingSelectScalar = {
    id?: boolean
    shop?: boolean
    status?: boolean
    friendReward?: boolean
    referrerReward?: boolean
    accountStatus?: boolean
    shareFacebook?: boolean
    shareTwitter?: boolean
    shareEmail?: boolean
    emailSubject?: boolean
    shareMessage?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ReferralSettingOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "shop" | "status" | "friendReward" | "referrerReward" | "accountStatus" | "shareFacebook" | "shareTwitter" | "shareEmail" | "emailSubject" | "shareMessage" | "createdAt" | "updatedAt", ExtArgs["result"]["referralSetting"]>

  export type $ReferralSettingPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ReferralSetting"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      shop: string
      status: string
      friendReward: string | null
      referrerReward: string | null
      accountStatus: string
      shareFacebook: boolean
      shareTwitter: boolean
      shareEmail: boolean
      emailSubject: string | null
      shareMessage: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["referralSetting"]>
    composites: {}
  }

  type ReferralSettingGetPayload<S extends boolean | null | undefined | ReferralSettingDefaultArgs> = $Result.GetResult<Prisma.$ReferralSettingPayload, S>

  type ReferralSettingCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ReferralSettingFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ReferralSettingCountAggregateInputType | true
    }

  export interface ReferralSettingDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ReferralSetting'], meta: { name: 'ReferralSetting' } }
    /**
     * Find zero or one ReferralSetting that matches the filter.
     * @param {ReferralSettingFindUniqueArgs} args - Arguments to find a ReferralSetting
     * @example
     * // Get one ReferralSetting
     * const referralSetting = await prisma.referralSetting.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ReferralSettingFindUniqueArgs>(args: SelectSubset<T, ReferralSettingFindUniqueArgs<ExtArgs>>): Prisma__ReferralSettingClient<$Result.GetResult<Prisma.$ReferralSettingPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ReferralSetting that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ReferralSettingFindUniqueOrThrowArgs} args - Arguments to find a ReferralSetting
     * @example
     * // Get one ReferralSetting
     * const referralSetting = await prisma.referralSetting.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ReferralSettingFindUniqueOrThrowArgs>(args: SelectSubset<T, ReferralSettingFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ReferralSettingClient<$Result.GetResult<Prisma.$ReferralSettingPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ReferralSetting that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReferralSettingFindFirstArgs} args - Arguments to find a ReferralSetting
     * @example
     * // Get one ReferralSetting
     * const referralSetting = await prisma.referralSetting.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ReferralSettingFindFirstArgs>(args?: SelectSubset<T, ReferralSettingFindFirstArgs<ExtArgs>>): Prisma__ReferralSettingClient<$Result.GetResult<Prisma.$ReferralSettingPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ReferralSetting that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReferralSettingFindFirstOrThrowArgs} args - Arguments to find a ReferralSetting
     * @example
     * // Get one ReferralSetting
     * const referralSetting = await prisma.referralSetting.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ReferralSettingFindFirstOrThrowArgs>(args?: SelectSubset<T, ReferralSettingFindFirstOrThrowArgs<ExtArgs>>): Prisma__ReferralSettingClient<$Result.GetResult<Prisma.$ReferralSettingPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ReferralSettings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReferralSettingFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ReferralSettings
     * const referralSettings = await prisma.referralSetting.findMany()
     * 
     * // Get first 10 ReferralSettings
     * const referralSettings = await prisma.referralSetting.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const referralSettingWithIdOnly = await prisma.referralSetting.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ReferralSettingFindManyArgs>(args?: SelectSubset<T, ReferralSettingFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReferralSettingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ReferralSetting.
     * @param {ReferralSettingCreateArgs} args - Arguments to create a ReferralSetting.
     * @example
     * // Create one ReferralSetting
     * const ReferralSetting = await prisma.referralSetting.create({
     *   data: {
     *     // ... data to create a ReferralSetting
     *   }
     * })
     * 
     */
    create<T extends ReferralSettingCreateArgs>(args: SelectSubset<T, ReferralSettingCreateArgs<ExtArgs>>): Prisma__ReferralSettingClient<$Result.GetResult<Prisma.$ReferralSettingPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ReferralSettings.
     * @param {ReferralSettingCreateManyArgs} args - Arguments to create many ReferralSettings.
     * @example
     * // Create many ReferralSettings
     * const referralSetting = await prisma.referralSetting.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ReferralSettingCreateManyArgs>(args?: SelectSubset<T, ReferralSettingCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ReferralSettings and returns the data saved in the database.
     * @param {ReferralSettingCreateManyAndReturnArgs} args - Arguments to create many ReferralSettings.
     * @example
     * // Create many ReferralSettings
     * const referralSetting = await prisma.referralSetting.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ReferralSettings and only return the `id`
     * const referralSettingWithIdOnly = await prisma.referralSetting.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ReferralSettingCreateManyAndReturnArgs>(args?: SelectSubset<T, ReferralSettingCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReferralSettingPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ReferralSetting.
     * @param {ReferralSettingDeleteArgs} args - Arguments to delete one ReferralSetting.
     * @example
     * // Delete one ReferralSetting
     * const ReferralSetting = await prisma.referralSetting.delete({
     *   where: {
     *     // ... filter to delete one ReferralSetting
     *   }
     * })
     * 
     */
    delete<T extends ReferralSettingDeleteArgs>(args: SelectSubset<T, ReferralSettingDeleteArgs<ExtArgs>>): Prisma__ReferralSettingClient<$Result.GetResult<Prisma.$ReferralSettingPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ReferralSetting.
     * @param {ReferralSettingUpdateArgs} args - Arguments to update one ReferralSetting.
     * @example
     * // Update one ReferralSetting
     * const referralSetting = await prisma.referralSetting.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ReferralSettingUpdateArgs>(args: SelectSubset<T, ReferralSettingUpdateArgs<ExtArgs>>): Prisma__ReferralSettingClient<$Result.GetResult<Prisma.$ReferralSettingPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ReferralSettings.
     * @param {ReferralSettingDeleteManyArgs} args - Arguments to filter ReferralSettings to delete.
     * @example
     * // Delete a few ReferralSettings
     * const { count } = await prisma.referralSetting.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ReferralSettingDeleteManyArgs>(args?: SelectSubset<T, ReferralSettingDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ReferralSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReferralSettingUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ReferralSettings
     * const referralSetting = await prisma.referralSetting.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ReferralSettingUpdateManyArgs>(args: SelectSubset<T, ReferralSettingUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ReferralSettings and returns the data updated in the database.
     * @param {ReferralSettingUpdateManyAndReturnArgs} args - Arguments to update many ReferralSettings.
     * @example
     * // Update many ReferralSettings
     * const referralSetting = await prisma.referralSetting.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ReferralSettings and only return the `id`
     * const referralSettingWithIdOnly = await prisma.referralSetting.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ReferralSettingUpdateManyAndReturnArgs>(args: SelectSubset<T, ReferralSettingUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ReferralSettingPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ReferralSetting.
     * @param {ReferralSettingUpsertArgs} args - Arguments to update or create a ReferralSetting.
     * @example
     * // Update or create a ReferralSetting
     * const referralSetting = await prisma.referralSetting.upsert({
     *   create: {
     *     // ... data to create a ReferralSetting
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ReferralSetting we want to update
     *   }
     * })
     */
    upsert<T extends ReferralSettingUpsertArgs>(args: SelectSubset<T, ReferralSettingUpsertArgs<ExtArgs>>): Prisma__ReferralSettingClient<$Result.GetResult<Prisma.$ReferralSettingPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ReferralSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReferralSettingCountArgs} args - Arguments to filter ReferralSettings to count.
     * @example
     * // Count the number of ReferralSettings
     * const count = await prisma.referralSetting.count({
     *   where: {
     *     // ... the filter for the ReferralSettings we want to count
     *   }
     * })
    **/
    count<T extends ReferralSettingCountArgs>(
      args?: Subset<T, ReferralSettingCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ReferralSettingCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ReferralSetting.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReferralSettingAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ReferralSettingAggregateArgs>(args: Subset<T, ReferralSettingAggregateArgs>): Prisma.PrismaPromise<GetReferralSettingAggregateType<T>>

    /**
     * Group by ReferralSetting.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ReferralSettingGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ReferralSettingGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ReferralSettingGroupByArgs['orderBy'] }
        : { orderBy?: ReferralSettingGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ReferralSettingGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetReferralSettingGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ReferralSetting model
   */
  readonly fields: ReferralSettingFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ReferralSetting.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ReferralSettingClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ReferralSetting model
   */
  interface ReferralSettingFieldRefs {
    readonly id: FieldRef<"ReferralSetting", 'Int'>
    readonly shop: FieldRef<"ReferralSetting", 'String'>
    readonly status: FieldRef<"ReferralSetting", 'String'>
    readonly friendReward: FieldRef<"ReferralSetting", 'String'>
    readonly referrerReward: FieldRef<"ReferralSetting", 'String'>
    readonly accountStatus: FieldRef<"ReferralSetting", 'String'>
    readonly shareFacebook: FieldRef<"ReferralSetting", 'Boolean'>
    readonly shareTwitter: FieldRef<"ReferralSetting", 'Boolean'>
    readonly shareEmail: FieldRef<"ReferralSetting", 'Boolean'>
    readonly emailSubject: FieldRef<"ReferralSetting", 'String'>
    readonly shareMessage: FieldRef<"ReferralSetting", 'String'>
    readonly createdAt: FieldRef<"ReferralSetting", 'DateTime'>
    readonly updatedAt: FieldRef<"ReferralSetting", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ReferralSetting findUnique
   */
  export type ReferralSettingFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReferralSetting
     */
    select?: ReferralSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReferralSetting
     */
    omit?: ReferralSettingOmit<ExtArgs> | null
    /**
     * Filter, which ReferralSetting to fetch.
     */
    where: ReferralSettingWhereUniqueInput
  }

  /**
   * ReferralSetting findUniqueOrThrow
   */
  export type ReferralSettingFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReferralSetting
     */
    select?: ReferralSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReferralSetting
     */
    omit?: ReferralSettingOmit<ExtArgs> | null
    /**
     * Filter, which ReferralSetting to fetch.
     */
    where: ReferralSettingWhereUniqueInput
  }

  /**
   * ReferralSetting findFirst
   */
  export type ReferralSettingFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReferralSetting
     */
    select?: ReferralSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReferralSetting
     */
    omit?: ReferralSettingOmit<ExtArgs> | null
    /**
     * Filter, which ReferralSetting to fetch.
     */
    where?: ReferralSettingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ReferralSettings to fetch.
     */
    orderBy?: ReferralSettingOrderByWithRelationInput | ReferralSettingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ReferralSettings.
     */
    cursor?: ReferralSettingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ReferralSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ReferralSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ReferralSettings.
     */
    distinct?: ReferralSettingScalarFieldEnum | ReferralSettingScalarFieldEnum[]
  }

  /**
   * ReferralSetting findFirstOrThrow
   */
  export type ReferralSettingFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReferralSetting
     */
    select?: ReferralSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReferralSetting
     */
    omit?: ReferralSettingOmit<ExtArgs> | null
    /**
     * Filter, which ReferralSetting to fetch.
     */
    where?: ReferralSettingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ReferralSettings to fetch.
     */
    orderBy?: ReferralSettingOrderByWithRelationInput | ReferralSettingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ReferralSettings.
     */
    cursor?: ReferralSettingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ReferralSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ReferralSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ReferralSettings.
     */
    distinct?: ReferralSettingScalarFieldEnum | ReferralSettingScalarFieldEnum[]
  }

  /**
   * ReferralSetting findMany
   */
  export type ReferralSettingFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReferralSetting
     */
    select?: ReferralSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReferralSetting
     */
    omit?: ReferralSettingOmit<ExtArgs> | null
    /**
     * Filter, which ReferralSettings to fetch.
     */
    where?: ReferralSettingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ReferralSettings to fetch.
     */
    orderBy?: ReferralSettingOrderByWithRelationInput | ReferralSettingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ReferralSettings.
     */
    cursor?: ReferralSettingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ReferralSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ReferralSettings.
     */
    skip?: number
    distinct?: ReferralSettingScalarFieldEnum | ReferralSettingScalarFieldEnum[]
  }

  /**
   * ReferralSetting create
   */
  export type ReferralSettingCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReferralSetting
     */
    select?: ReferralSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReferralSetting
     */
    omit?: ReferralSettingOmit<ExtArgs> | null
    /**
     * The data needed to create a ReferralSetting.
     */
    data: XOR<ReferralSettingCreateInput, ReferralSettingUncheckedCreateInput>
  }

  /**
   * ReferralSetting createMany
   */
  export type ReferralSettingCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ReferralSettings.
     */
    data: ReferralSettingCreateManyInput | ReferralSettingCreateManyInput[]
  }

  /**
   * ReferralSetting createManyAndReturn
   */
  export type ReferralSettingCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReferralSetting
     */
    select?: ReferralSettingSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ReferralSetting
     */
    omit?: ReferralSettingOmit<ExtArgs> | null
    /**
     * The data used to create many ReferralSettings.
     */
    data: ReferralSettingCreateManyInput | ReferralSettingCreateManyInput[]
  }

  /**
   * ReferralSetting update
   */
  export type ReferralSettingUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReferralSetting
     */
    select?: ReferralSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReferralSetting
     */
    omit?: ReferralSettingOmit<ExtArgs> | null
    /**
     * The data needed to update a ReferralSetting.
     */
    data: XOR<ReferralSettingUpdateInput, ReferralSettingUncheckedUpdateInput>
    /**
     * Choose, which ReferralSetting to update.
     */
    where: ReferralSettingWhereUniqueInput
  }

  /**
   * ReferralSetting updateMany
   */
  export type ReferralSettingUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ReferralSettings.
     */
    data: XOR<ReferralSettingUpdateManyMutationInput, ReferralSettingUncheckedUpdateManyInput>
    /**
     * Filter which ReferralSettings to update
     */
    where?: ReferralSettingWhereInput
    /**
     * Limit how many ReferralSettings to update.
     */
    limit?: number
  }

  /**
   * ReferralSetting updateManyAndReturn
   */
  export type ReferralSettingUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReferralSetting
     */
    select?: ReferralSettingSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ReferralSetting
     */
    omit?: ReferralSettingOmit<ExtArgs> | null
    /**
     * The data used to update ReferralSettings.
     */
    data: XOR<ReferralSettingUpdateManyMutationInput, ReferralSettingUncheckedUpdateManyInput>
    /**
     * Filter which ReferralSettings to update
     */
    where?: ReferralSettingWhereInput
    /**
     * Limit how many ReferralSettings to update.
     */
    limit?: number
  }

  /**
   * ReferralSetting upsert
   */
  export type ReferralSettingUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReferralSetting
     */
    select?: ReferralSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReferralSetting
     */
    omit?: ReferralSettingOmit<ExtArgs> | null
    /**
     * The filter to search for the ReferralSetting to update in case it exists.
     */
    where: ReferralSettingWhereUniqueInput
    /**
     * In case the ReferralSetting found by the `where` argument doesn't exist, create a new ReferralSetting with this data.
     */
    create: XOR<ReferralSettingCreateInput, ReferralSettingUncheckedCreateInput>
    /**
     * In case the ReferralSetting was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ReferralSettingUpdateInput, ReferralSettingUncheckedUpdateInput>
  }

  /**
   * ReferralSetting delete
   */
  export type ReferralSettingDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReferralSetting
     */
    select?: ReferralSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReferralSetting
     */
    omit?: ReferralSettingOmit<ExtArgs> | null
    /**
     * Filter which ReferralSetting to delete.
     */
    where: ReferralSettingWhereUniqueInput
  }

  /**
   * ReferralSetting deleteMany
   */
  export type ReferralSettingDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ReferralSettings to delete
     */
    where?: ReferralSettingWhereInput
    /**
     * Limit how many ReferralSettings to delete.
     */
    limit?: number
  }

  /**
   * ReferralSetting without action
   */
  export type ReferralSettingDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ReferralSetting
     */
    select?: ReferralSettingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ReferralSetting
     */
    omit?: ReferralSettingOmit<ExtArgs> | null
  }


  /**
   * Model Translation
   */

  export type AggregateTranslation = {
    _count: TranslationCountAggregateOutputType | null
    _avg: TranslationAvgAggregateOutputType | null
    _sum: TranslationSumAggregateOutputType | null
    _min: TranslationMinAggregateOutputType | null
    _max: TranslationMaxAggregateOutputType | null
  }

  export type TranslationAvgAggregateOutputType = {
    id: number | null
  }

  export type TranslationSumAggregateOutputType = {
    id: number | null
  }

  export type TranslationMinAggregateOutputType = {
    id: number | null
    shop: string | null
    locale: string | null
    key: string | null
    value: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TranslationMaxAggregateOutputType = {
    id: number | null
    shop: string | null
    locale: string | null
    key: string | null
    value: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TranslationCountAggregateOutputType = {
    id: number
    shop: number
    locale: number
    key: number
    value: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type TranslationAvgAggregateInputType = {
    id?: true
  }

  export type TranslationSumAggregateInputType = {
    id?: true
  }

  export type TranslationMinAggregateInputType = {
    id?: true
    shop?: true
    locale?: true
    key?: true
    value?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TranslationMaxAggregateInputType = {
    id?: true
    shop?: true
    locale?: true
    key?: true
    value?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TranslationCountAggregateInputType = {
    id?: true
    shop?: true
    locale?: true
    key?: true
    value?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type TranslationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Translation to aggregate.
     */
    where?: TranslationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Translations to fetch.
     */
    orderBy?: TranslationOrderByWithRelationInput | TranslationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TranslationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Translations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Translations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Translations
    **/
    _count?: true | TranslationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TranslationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TranslationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TranslationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TranslationMaxAggregateInputType
  }

  export type GetTranslationAggregateType<T extends TranslationAggregateArgs> = {
        [P in keyof T & keyof AggregateTranslation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTranslation[P]>
      : GetScalarType<T[P], AggregateTranslation[P]>
  }




  export type TranslationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TranslationWhereInput
    orderBy?: TranslationOrderByWithAggregationInput | TranslationOrderByWithAggregationInput[]
    by: TranslationScalarFieldEnum[] | TranslationScalarFieldEnum
    having?: TranslationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TranslationCountAggregateInputType | true
    _avg?: TranslationAvgAggregateInputType
    _sum?: TranslationSumAggregateInputType
    _min?: TranslationMinAggregateInputType
    _max?: TranslationMaxAggregateInputType
  }

  export type TranslationGroupByOutputType = {
    id: number
    shop: string
    locale: string
    key: string
    value: string
    createdAt: Date
    updatedAt: Date
    _count: TranslationCountAggregateOutputType | null
    _avg: TranslationAvgAggregateOutputType | null
    _sum: TranslationSumAggregateOutputType | null
    _min: TranslationMinAggregateOutputType | null
    _max: TranslationMaxAggregateOutputType | null
  }

  type GetTranslationGroupByPayload<T extends TranslationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TranslationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TranslationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TranslationGroupByOutputType[P]>
            : GetScalarType<T[P], TranslationGroupByOutputType[P]>
        }
      >
    >


  export type TranslationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shop?: boolean
    locale?: boolean
    key?: boolean
    value?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["translation"]>

  export type TranslationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shop?: boolean
    locale?: boolean
    key?: boolean
    value?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["translation"]>

  export type TranslationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shop?: boolean
    locale?: boolean
    key?: boolean
    value?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["translation"]>

  export type TranslationSelectScalar = {
    id?: boolean
    shop?: boolean
    locale?: boolean
    key?: boolean
    value?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type TranslationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "shop" | "locale" | "key" | "value" | "createdAt" | "updatedAt", ExtArgs["result"]["translation"]>

  export type $TranslationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Translation"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      shop: string
      locale: string
      key: string
      value: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["translation"]>
    composites: {}
  }

  type TranslationGetPayload<S extends boolean | null | undefined | TranslationDefaultArgs> = $Result.GetResult<Prisma.$TranslationPayload, S>

  type TranslationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TranslationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TranslationCountAggregateInputType | true
    }

  export interface TranslationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Translation'], meta: { name: 'Translation' } }
    /**
     * Find zero or one Translation that matches the filter.
     * @param {TranslationFindUniqueArgs} args - Arguments to find a Translation
     * @example
     * // Get one Translation
     * const translation = await prisma.translation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TranslationFindUniqueArgs>(args: SelectSubset<T, TranslationFindUniqueArgs<ExtArgs>>): Prisma__TranslationClient<$Result.GetResult<Prisma.$TranslationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Translation that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TranslationFindUniqueOrThrowArgs} args - Arguments to find a Translation
     * @example
     * // Get one Translation
     * const translation = await prisma.translation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TranslationFindUniqueOrThrowArgs>(args: SelectSubset<T, TranslationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TranslationClient<$Result.GetResult<Prisma.$TranslationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Translation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TranslationFindFirstArgs} args - Arguments to find a Translation
     * @example
     * // Get one Translation
     * const translation = await prisma.translation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TranslationFindFirstArgs>(args?: SelectSubset<T, TranslationFindFirstArgs<ExtArgs>>): Prisma__TranslationClient<$Result.GetResult<Prisma.$TranslationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Translation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TranslationFindFirstOrThrowArgs} args - Arguments to find a Translation
     * @example
     * // Get one Translation
     * const translation = await prisma.translation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TranslationFindFirstOrThrowArgs>(args?: SelectSubset<T, TranslationFindFirstOrThrowArgs<ExtArgs>>): Prisma__TranslationClient<$Result.GetResult<Prisma.$TranslationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Translations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TranslationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Translations
     * const translations = await prisma.translation.findMany()
     * 
     * // Get first 10 Translations
     * const translations = await prisma.translation.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const translationWithIdOnly = await prisma.translation.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TranslationFindManyArgs>(args?: SelectSubset<T, TranslationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TranslationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Translation.
     * @param {TranslationCreateArgs} args - Arguments to create a Translation.
     * @example
     * // Create one Translation
     * const Translation = await prisma.translation.create({
     *   data: {
     *     // ... data to create a Translation
     *   }
     * })
     * 
     */
    create<T extends TranslationCreateArgs>(args: SelectSubset<T, TranslationCreateArgs<ExtArgs>>): Prisma__TranslationClient<$Result.GetResult<Prisma.$TranslationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Translations.
     * @param {TranslationCreateManyArgs} args - Arguments to create many Translations.
     * @example
     * // Create many Translations
     * const translation = await prisma.translation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TranslationCreateManyArgs>(args?: SelectSubset<T, TranslationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Translations and returns the data saved in the database.
     * @param {TranslationCreateManyAndReturnArgs} args - Arguments to create many Translations.
     * @example
     * // Create many Translations
     * const translation = await prisma.translation.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Translations and only return the `id`
     * const translationWithIdOnly = await prisma.translation.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TranslationCreateManyAndReturnArgs>(args?: SelectSubset<T, TranslationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TranslationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Translation.
     * @param {TranslationDeleteArgs} args - Arguments to delete one Translation.
     * @example
     * // Delete one Translation
     * const Translation = await prisma.translation.delete({
     *   where: {
     *     // ... filter to delete one Translation
     *   }
     * })
     * 
     */
    delete<T extends TranslationDeleteArgs>(args: SelectSubset<T, TranslationDeleteArgs<ExtArgs>>): Prisma__TranslationClient<$Result.GetResult<Prisma.$TranslationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Translation.
     * @param {TranslationUpdateArgs} args - Arguments to update one Translation.
     * @example
     * // Update one Translation
     * const translation = await prisma.translation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TranslationUpdateArgs>(args: SelectSubset<T, TranslationUpdateArgs<ExtArgs>>): Prisma__TranslationClient<$Result.GetResult<Prisma.$TranslationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Translations.
     * @param {TranslationDeleteManyArgs} args - Arguments to filter Translations to delete.
     * @example
     * // Delete a few Translations
     * const { count } = await prisma.translation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TranslationDeleteManyArgs>(args?: SelectSubset<T, TranslationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Translations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TranslationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Translations
     * const translation = await prisma.translation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TranslationUpdateManyArgs>(args: SelectSubset<T, TranslationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Translations and returns the data updated in the database.
     * @param {TranslationUpdateManyAndReturnArgs} args - Arguments to update many Translations.
     * @example
     * // Update many Translations
     * const translation = await prisma.translation.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Translations and only return the `id`
     * const translationWithIdOnly = await prisma.translation.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TranslationUpdateManyAndReturnArgs>(args: SelectSubset<T, TranslationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TranslationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Translation.
     * @param {TranslationUpsertArgs} args - Arguments to update or create a Translation.
     * @example
     * // Update or create a Translation
     * const translation = await prisma.translation.upsert({
     *   create: {
     *     // ... data to create a Translation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Translation we want to update
     *   }
     * })
     */
    upsert<T extends TranslationUpsertArgs>(args: SelectSubset<T, TranslationUpsertArgs<ExtArgs>>): Prisma__TranslationClient<$Result.GetResult<Prisma.$TranslationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Translations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TranslationCountArgs} args - Arguments to filter Translations to count.
     * @example
     * // Count the number of Translations
     * const count = await prisma.translation.count({
     *   where: {
     *     // ... the filter for the Translations we want to count
     *   }
     * })
    **/
    count<T extends TranslationCountArgs>(
      args?: Subset<T, TranslationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TranslationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Translation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TranslationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TranslationAggregateArgs>(args: Subset<T, TranslationAggregateArgs>): Prisma.PrismaPromise<GetTranslationAggregateType<T>>

    /**
     * Group by Translation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TranslationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TranslationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TranslationGroupByArgs['orderBy'] }
        : { orderBy?: TranslationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TranslationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTranslationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Translation model
   */
  readonly fields: TranslationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Translation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TranslationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Translation model
   */
  interface TranslationFieldRefs {
    readonly id: FieldRef<"Translation", 'Int'>
    readonly shop: FieldRef<"Translation", 'String'>
    readonly locale: FieldRef<"Translation", 'String'>
    readonly key: FieldRef<"Translation", 'String'>
    readonly value: FieldRef<"Translation", 'String'>
    readonly createdAt: FieldRef<"Translation", 'DateTime'>
    readonly updatedAt: FieldRef<"Translation", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Translation findUnique
   */
  export type TranslationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Translation
     */
    select?: TranslationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Translation
     */
    omit?: TranslationOmit<ExtArgs> | null
    /**
     * Filter, which Translation to fetch.
     */
    where: TranslationWhereUniqueInput
  }

  /**
   * Translation findUniqueOrThrow
   */
  export type TranslationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Translation
     */
    select?: TranslationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Translation
     */
    omit?: TranslationOmit<ExtArgs> | null
    /**
     * Filter, which Translation to fetch.
     */
    where: TranslationWhereUniqueInput
  }

  /**
   * Translation findFirst
   */
  export type TranslationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Translation
     */
    select?: TranslationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Translation
     */
    omit?: TranslationOmit<ExtArgs> | null
    /**
     * Filter, which Translation to fetch.
     */
    where?: TranslationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Translations to fetch.
     */
    orderBy?: TranslationOrderByWithRelationInput | TranslationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Translations.
     */
    cursor?: TranslationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Translations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Translations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Translations.
     */
    distinct?: TranslationScalarFieldEnum | TranslationScalarFieldEnum[]
  }

  /**
   * Translation findFirstOrThrow
   */
  export type TranslationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Translation
     */
    select?: TranslationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Translation
     */
    omit?: TranslationOmit<ExtArgs> | null
    /**
     * Filter, which Translation to fetch.
     */
    where?: TranslationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Translations to fetch.
     */
    orderBy?: TranslationOrderByWithRelationInput | TranslationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Translations.
     */
    cursor?: TranslationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Translations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Translations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Translations.
     */
    distinct?: TranslationScalarFieldEnum | TranslationScalarFieldEnum[]
  }

  /**
   * Translation findMany
   */
  export type TranslationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Translation
     */
    select?: TranslationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Translation
     */
    omit?: TranslationOmit<ExtArgs> | null
    /**
     * Filter, which Translations to fetch.
     */
    where?: TranslationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Translations to fetch.
     */
    orderBy?: TranslationOrderByWithRelationInput | TranslationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Translations.
     */
    cursor?: TranslationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Translations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Translations.
     */
    skip?: number
    distinct?: TranslationScalarFieldEnum | TranslationScalarFieldEnum[]
  }

  /**
   * Translation create
   */
  export type TranslationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Translation
     */
    select?: TranslationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Translation
     */
    omit?: TranslationOmit<ExtArgs> | null
    /**
     * The data needed to create a Translation.
     */
    data: XOR<TranslationCreateInput, TranslationUncheckedCreateInput>
  }

  /**
   * Translation createMany
   */
  export type TranslationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Translations.
     */
    data: TranslationCreateManyInput | TranslationCreateManyInput[]
  }

  /**
   * Translation createManyAndReturn
   */
  export type TranslationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Translation
     */
    select?: TranslationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Translation
     */
    omit?: TranslationOmit<ExtArgs> | null
    /**
     * The data used to create many Translations.
     */
    data: TranslationCreateManyInput | TranslationCreateManyInput[]
  }

  /**
   * Translation update
   */
  export type TranslationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Translation
     */
    select?: TranslationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Translation
     */
    omit?: TranslationOmit<ExtArgs> | null
    /**
     * The data needed to update a Translation.
     */
    data: XOR<TranslationUpdateInput, TranslationUncheckedUpdateInput>
    /**
     * Choose, which Translation to update.
     */
    where: TranslationWhereUniqueInput
  }

  /**
   * Translation updateMany
   */
  export type TranslationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Translations.
     */
    data: XOR<TranslationUpdateManyMutationInput, TranslationUncheckedUpdateManyInput>
    /**
     * Filter which Translations to update
     */
    where?: TranslationWhereInput
    /**
     * Limit how many Translations to update.
     */
    limit?: number
  }

  /**
   * Translation updateManyAndReturn
   */
  export type TranslationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Translation
     */
    select?: TranslationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Translation
     */
    omit?: TranslationOmit<ExtArgs> | null
    /**
     * The data used to update Translations.
     */
    data: XOR<TranslationUpdateManyMutationInput, TranslationUncheckedUpdateManyInput>
    /**
     * Filter which Translations to update
     */
    where?: TranslationWhereInput
    /**
     * Limit how many Translations to update.
     */
    limit?: number
  }

  /**
   * Translation upsert
   */
  export type TranslationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Translation
     */
    select?: TranslationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Translation
     */
    omit?: TranslationOmit<ExtArgs> | null
    /**
     * The filter to search for the Translation to update in case it exists.
     */
    where: TranslationWhereUniqueInput
    /**
     * In case the Translation found by the `where` argument doesn't exist, create a new Translation with this data.
     */
    create: XOR<TranslationCreateInput, TranslationUncheckedCreateInput>
    /**
     * In case the Translation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TranslationUpdateInput, TranslationUncheckedUpdateInput>
  }

  /**
   * Translation delete
   */
  export type TranslationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Translation
     */
    select?: TranslationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Translation
     */
    omit?: TranslationOmit<ExtArgs> | null
    /**
     * Filter which Translation to delete.
     */
    where: TranslationWhereUniqueInput
  }

  /**
   * Translation deleteMany
   */
  export type TranslationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Translations to delete
     */
    where?: TranslationWhereInput
    /**
     * Limit how many Translations to delete.
     */
    limit?: number
  }

  /**
   * Translation without action
   */
  export type TranslationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Translation
     */
    select?: TranslationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Translation
     */
    omit?: TranslationOmit<ExtArgs> | null
  }


  /**
   * Model CartLoyalty
   */

  export type AggregateCartLoyalty = {
    _count: CartLoyaltyCountAggregateOutputType | null
    _avg: CartLoyaltyAvgAggregateOutputType | null
    _sum: CartLoyaltySumAggregateOutputType | null
    _min: CartLoyaltyMinAggregateOutputType | null
    _max: CartLoyaltyMaxAggregateOutputType | null
  }

  export type CartLoyaltyAvgAggregateOutputType = {
    earnRate: Decimal | null
    minOrderAmount: Decimal | null
    maxEarnPoints: number | null
    redeemRate: Decimal | null
    minRedeemPoints: number | null
    maxRedeemPoints: number | null
    borderRadius: number | null
  }

  export type CartLoyaltySumAggregateOutputType = {
    earnRate: Decimal | null
    minOrderAmount: Decimal | null
    maxEarnPoints: number | null
    redeemRate: Decimal | null
    minRedeemPoints: number | null
    maxRedeemPoints: number | null
    borderRadius: number | null
  }

  export type CartLoyaltyMinAggregateOutputType = {
    id: string | null
    shop: string | null
    storefrontToken: string | null
    enabled: boolean | null
    earnRate: Decimal | null
    minOrderAmount: Decimal | null
    maxEarnPoints: number | null
    redeemRate: Decimal | null
    minRedeemPoints: number | null
    maxRedeemPoints: number | null
    showInCart: boolean | null
    showInDrawer: boolean | null
    position: string | null
    primaryColor: string | null
    secondaryColor: string | null
    borderRadius: number | null
    customCss: string | null
    autoApply: boolean | null
    showIcon: boolean | null
    iconStyle: string | null
    earnMessage: string | null
    redeemMessage: string | null
    successMessage: string | null
    excludeProducts: string | null
    excludeCollections: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CartLoyaltyMaxAggregateOutputType = {
    id: string | null
    shop: string | null
    storefrontToken: string | null
    enabled: boolean | null
    earnRate: Decimal | null
    minOrderAmount: Decimal | null
    maxEarnPoints: number | null
    redeemRate: Decimal | null
    minRedeemPoints: number | null
    maxRedeemPoints: number | null
    showInCart: boolean | null
    showInDrawer: boolean | null
    position: string | null
    primaryColor: string | null
    secondaryColor: string | null
    borderRadius: number | null
    customCss: string | null
    autoApply: boolean | null
    showIcon: boolean | null
    iconStyle: string | null
    earnMessage: string | null
    redeemMessage: string | null
    successMessage: string | null
    excludeProducts: string | null
    excludeCollections: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CartLoyaltyCountAggregateOutputType = {
    id: number
    shop: number
    storefrontToken: number
    enabled: number
    earnRate: number
    minOrderAmount: number
    maxEarnPoints: number
    redeemRate: number
    minRedeemPoints: number
    maxRedeemPoints: number
    showInCart: number
    showInDrawer: number
    position: number
    primaryColor: number
    secondaryColor: number
    borderRadius: number
    customCss: number
    autoApply: number
    showIcon: number
    iconStyle: number
    earnMessage: number
    redeemMessage: number
    successMessage: number
    excludeProducts: number
    excludeCollections: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type CartLoyaltyAvgAggregateInputType = {
    earnRate?: true
    minOrderAmount?: true
    maxEarnPoints?: true
    redeemRate?: true
    minRedeemPoints?: true
    maxRedeemPoints?: true
    borderRadius?: true
  }

  export type CartLoyaltySumAggregateInputType = {
    earnRate?: true
    minOrderAmount?: true
    maxEarnPoints?: true
    redeemRate?: true
    minRedeemPoints?: true
    maxRedeemPoints?: true
    borderRadius?: true
  }

  export type CartLoyaltyMinAggregateInputType = {
    id?: true
    shop?: true
    storefrontToken?: true
    enabled?: true
    earnRate?: true
    minOrderAmount?: true
    maxEarnPoints?: true
    redeemRate?: true
    minRedeemPoints?: true
    maxRedeemPoints?: true
    showInCart?: true
    showInDrawer?: true
    position?: true
    primaryColor?: true
    secondaryColor?: true
    borderRadius?: true
    customCss?: true
    autoApply?: true
    showIcon?: true
    iconStyle?: true
    earnMessage?: true
    redeemMessage?: true
    successMessage?: true
    excludeProducts?: true
    excludeCollections?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CartLoyaltyMaxAggregateInputType = {
    id?: true
    shop?: true
    storefrontToken?: true
    enabled?: true
    earnRate?: true
    minOrderAmount?: true
    maxEarnPoints?: true
    redeemRate?: true
    minRedeemPoints?: true
    maxRedeemPoints?: true
    showInCart?: true
    showInDrawer?: true
    position?: true
    primaryColor?: true
    secondaryColor?: true
    borderRadius?: true
    customCss?: true
    autoApply?: true
    showIcon?: true
    iconStyle?: true
    earnMessage?: true
    redeemMessage?: true
    successMessage?: true
    excludeProducts?: true
    excludeCollections?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CartLoyaltyCountAggregateInputType = {
    id?: true
    shop?: true
    storefrontToken?: true
    enabled?: true
    earnRate?: true
    minOrderAmount?: true
    maxEarnPoints?: true
    redeemRate?: true
    minRedeemPoints?: true
    maxRedeemPoints?: true
    showInCart?: true
    showInDrawer?: true
    position?: true
    primaryColor?: true
    secondaryColor?: true
    borderRadius?: true
    customCss?: true
    autoApply?: true
    showIcon?: true
    iconStyle?: true
    earnMessage?: true
    redeemMessage?: true
    successMessage?: true
    excludeProducts?: true
    excludeCollections?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type CartLoyaltyAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CartLoyalty to aggregate.
     */
    where?: CartLoyaltyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CartLoyalties to fetch.
     */
    orderBy?: CartLoyaltyOrderByWithRelationInput | CartLoyaltyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CartLoyaltyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CartLoyalties from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CartLoyalties.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CartLoyalties
    **/
    _count?: true | CartLoyaltyCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CartLoyaltyAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CartLoyaltySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CartLoyaltyMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CartLoyaltyMaxAggregateInputType
  }

  export type GetCartLoyaltyAggregateType<T extends CartLoyaltyAggregateArgs> = {
        [P in keyof T & keyof AggregateCartLoyalty]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCartLoyalty[P]>
      : GetScalarType<T[P], AggregateCartLoyalty[P]>
  }




  export type CartLoyaltyGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CartLoyaltyWhereInput
    orderBy?: CartLoyaltyOrderByWithAggregationInput | CartLoyaltyOrderByWithAggregationInput[]
    by: CartLoyaltyScalarFieldEnum[] | CartLoyaltyScalarFieldEnum
    having?: CartLoyaltyScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CartLoyaltyCountAggregateInputType | true
    _avg?: CartLoyaltyAvgAggregateInputType
    _sum?: CartLoyaltySumAggregateInputType
    _min?: CartLoyaltyMinAggregateInputType
    _max?: CartLoyaltyMaxAggregateInputType
  }

  export type CartLoyaltyGroupByOutputType = {
    id: string
    shop: string
    storefrontToken: string | null
    enabled: boolean
    earnRate: Decimal
    minOrderAmount: Decimal
    maxEarnPoints: number
    redeemRate: Decimal
    minRedeemPoints: number
    maxRedeemPoints: number
    showInCart: boolean
    showInDrawer: boolean
    position: string
    primaryColor: string
    secondaryColor: string
    borderRadius: number
    customCss: string | null
    autoApply: boolean
    showIcon: boolean
    iconStyle: string
    earnMessage: string
    redeemMessage: string
    successMessage: string
    excludeProducts: string | null
    excludeCollections: string | null
    createdAt: Date
    updatedAt: Date
    _count: CartLoyaltyCountAggregateOutputType | null
    _avg: CartLoyaltyAvgAggregateOutputType | null
    _sum: CartLoyaltySumAggregateOutputType | null
    _min: CartLoyaltyMinAggregateOutputType | null
    _max: CartLoyaltyMaxAggregateOutputType | null
  }

  type GetCartLoyaltyGroupByPayload<T extends CartLoyaltyGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CartLoyaltyGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CartLoyaltyGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CartLoyaltyGroupByOutputType[P]>
            : GetScalarType<T[P], CartLoyaltyGroupByOutputType[P]>
        }
      >
    >


  export type CartLoyaltySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shop?: boolean
    storefrontToken?: boolean
    enabled?: boolean
    earnRate?: boolean
    minOrderAmount?: boolean
    maxEarnPoints?: boolean
    redeemRate?: boolean
    minRedeemPoints?: boolean
    maxRedeemPoints?: boolean
    showInCart?: boolean
    showInDrawer?: boolean
    position?: boolean
    primaryColor?: boolean
    secondaryColor?: boolean
    borderRadius?: boolean
    customCss?: boolean
    autoApply?: boolean
    showIcon?: boolean
    iconStyle?: boolean
    earnMessage?: boolean
    redeemMessage?: boolean
    successMessage?: boolean
    excludeProducts?: boolean
    excludeCollections?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["cartLoyalty"]>

  export type CartLoyaltySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shop?: boolean
    storefrontToken?: boolean
    enabled?: boolean
    earnRate?: boolean
    minOrderAmount?: boolean
    maxEarnPoints?: boolean
    redeemRate?: boolean
    minRedeemPoints?: boolean
    maxRedeemPoints?: boolean
    showInCart?: boolean
    showInDrawer?: boolean
    position?: boolean
    primaryColor?: boolean
    secondaryColor?: boolean
    borderRadius?: boolean
    customCss?: boolean
    autoApply?: boolean
    showIcon?: boolean
    iconStyle?: boolean
    earnMessage?: boolean
    redeemMessage?: boolean
    successMessage?: boolean
    excludeProducts?: boolean
    excludeCollections?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["cartLoyalty"]>

  export type CartLoyaltySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    shop?: boolean
    storefrontToken?: boolean
    enabled?: boolean
    earnRate?: boolean
    minOrderAmount?: boolean
    maxEarnPoints?: boolean
    redeemRate?: boolean
    minRedeemPoints?: boolean
    maxRedeemPoints?: boolean
    showInCart?: boolean
    showInDrawer?: boolean
    position?: boolean
    primaryColor?: boolean
    secondaryColor?: boolean
    borderRadius?: boolean
    customCss?: boolean
    autoApply?: boolean
    showIcon?: boolean
    iconStyle?: boolean
    earnMessage?: boolean
    redeemMessage?: boolean
    successMessage?: boolean
    excludeProducts?: boolean
    excludeCollections?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["cartLoyalty"]>

  export type CartLoyaltySelectScalar = {
    id?: boolean
    shop?: boolean
    storefrontToken?: boolean
    enabled?: boolean
    earnRate?: boolean
    minOrderAmount?: boolean
    maxEarnPoints?: boolean
    redeemRate?: boolean
    minRedeemPoints?: boolean
    maxRedeemPoints?: boolean
    showInCart?: boolean
    showInDrawer?: boolean
    position?: boolean
    primaryColor?: boolean
    secondaryColor?: boolean
    borderRadius?: boolean
    customCss?: boolean
    autoApply?: boolean
    showIcon?: boolean
    iconStyle?: boolean
    earnMessage?: boolean
    redeemMessage?: boolean
    successMessage?: boolean
    excludeProducts?: boolean
    excludeCollections?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type CartLoyaltyOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "shop" | "storefrontToken" | "enabled" | "earnRate" | "minOrderAmount" | "maxEarnPoints" | "redeemRate" | "minRedeemPoints" | "maxRedeemPoints" | "showInCart" | "showInDrawer" | "position" | "primaryColor" | "secondaryColor" | "borderRadius" | "customCss" | "autoApply" | "showIcon" | "iconStyle" | "earnMessage" | "redeemMessage" | "successMessage" | "excludeProducts" | "excludeCollections" | "createdAt" | "updatedAt", ExtArgs["result"]["cartLoyalty"]>

  export type $CartLoyaltyPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CartLoyalty"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      shop: string
      storefrontToken: string | null
      enabled: boolean
      earnRate: Prisma.Decimal
      minOrderAmount: Prisma.Decimal
      maxEarnPoints: number
      redeemRate: Prisma.Decimal
      minRedeemPoints: number
      maxRedeemPoints: number
      showInCart: boolean
      showInDrawer: boolean
      position: string
      primaryColor: string
      secondaryColor: string
      borderRadius: number
      customCss: string | null
      autoApply: boolean
      showIcon: boolean
      iconStyle: string
      earnMessage: string
      redeemMessage: string
      successMessage: string
      excludeProducts: string | null
      excludeCollections: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["cartLoyalty"]>
    composites: {}
  }

  type CartLoyaltyGetPayload<S extends boolean | null | undefined | CartLoyaltyDefaultArgs> = $Result.GetResult<Prisma.$CartLoyaltyPayload, S>

  type CartLoyaltyCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CartLoyaltyFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CartLoyaltyCountAggregateInputType | true
    }

  export interface CartLoyaltyDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CartLoyalty'], meta: { name: 'CartLoyalty' } }
    /**
     * Find zero or one CartLoyalty that matches the filter.
     * @param {CartLoyaltyFindUniqueArgs} args - Arguments to find a CartLoyalty
     * @example
     * // Get one CartLoyalty
     * const cartLoyalty = await prisma.cartLoyalty.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CartLoyaltyFindUniqueArgs>(args: SelectSubset<T, CartLoyaltyFindUniqueArgs<ExtArgs>>): Prisma__CartLoyaltyClient<$Result.GetResult<Prisma.$CartLoyaltyPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CartLoyalty that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CartLoyaltyFindUniqueOrThrowArgs} args - Arguments to find a CartLoyalty
     * @example
     * // Get one CartLoyalty
     * const cartLoyalty = await prisma.cartLoyalty.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CartLoyaltyFindUniqueOrThrowArgs>(args: SelectSubset<T, CartLoyaltyFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CartLoyaltyClient<$Result.GetResult<Prisma.$CartLoyaltyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CartLoyalty that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CartLoyaltyFindFirstArgs} args - Arguments to find a CartLoyalty
     * @example
     * // Get one CartLoyalty
     * const cartLoyalty = await prisma.cartLoyalty.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CartLoyaltyFindFirstArgs>(args?: SelectSubset<T, CartLoyaltyFindFirstArgs<ExtArgs>>): Prisma__CartLoyaltyClient<$Result.GetResult<Prisma.$CartLoyaltyPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CartLoyalty that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CartLoyaltyFindFirstOrThrowArgs} args - Arguments to find a CartLoyalty
     * @example
     * // Get one CartLoyalty
     * const cartLoyalty = await prisma.cartLoyalty.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CartLoyaltyFindFirstOrThrowArgs>(args?: SelectSubset<T, CartLoyaltyFindFirstOrThrowArgs<ExtArgs>>): Prisma__CartLoyaltyClient<$Result.GetResult<Prisma.$CartLoyaltyPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CartLoyalties that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CartLoyaltyFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CartLoyalties
     * const cartLoyalties = await prisma.cartLoyalty.findMany()
     * 
     * // Get first 10 CartLoyalties
     * const cartLoyalties = await prisma.cartLoyalty.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const cartLoyaltyWithIdOnly = await prisma.cartLoyalty.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CartLoyaltyFindManyArgs>(args?: SelectSubset<T, CartLoyaltyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CartLoyaltyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CartLoyalty.
     * @param {CartLoyaltyCreateArgs} args - Arguments to create a CartLoyalty.
     * @example
     * // Create one CartLoyalty
     * const CartLoyalty = await prisma.cartLoyalty.create({
     *   data: {
     *     // ... data to create a CartLoyalty
     *   }
     * })
     * 
     */
    create<T extends CartLoyaltyCreateArgs>(args: SelectSubset<T, CartLoyaltyCreateArgs<ExtArgs>>): Prisma__CartLoyaltyClient<$Result.GetResult<Prisma.$CartLoyaltyPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CartLoyalties.
     * @param {CartLoyaltyCreateManyArgs} args - Arguments to create many CartLoyalties.
     * @example
     * // Create many CartLoyalties
     * const cartLoyalty = await prisma.cartLoyalty.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CartLoyaltyCreateManyArgs>(args?: SelectSubset<T, CartLoyaltyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CartLoyalties and returns the data saved in the database.
     * @param {CartLoyaltyCreateManyAndReturnArgs} args - Arguments to create many CartLoyalties.
     * @example
     * // Create many CartLoyalties
     * const cartLoyalty = await prisma.cartLoyalty.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CartLoyalties and only return the `id`
     * const cartLoyaltyWithIdOnly = await prisma.cartLoyalty.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CartLoyaltyCreateManyAndReturnArgs>(args?: SelectSubset<T, CartLoyaltyCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CartLoyaltyPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a CartLoyalty.
     * @param {CartLoyaltyDeleteArgs} args - Arguments to delete one CartLoyalty.
     * @example
     * // Delete one CartLoyalty
     * const CartLoyalty = await prisma.cartLoyalty.delete({
     *   where: {
     *     // ... filter to delete one CartLoyalty
     *   }
     * })
     * 
     */
    delete<T extends CartLoyaltyDeleteArgs>(args: SelectSubset<T, CartLoyaltyDeleteArgs<ExtArgs>>): Prisma__CartLoyaltyClient<$Result.GetResult<Prisma.$CartLoyaltyPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CartLoyalty.
     * @param {CartLoyaltyUpdateArgs} args - Arguments to update one CartLoyalty.
     * @example
     * // Update one CartLoyalty
     * const cartLoyalty = await prisma.cartLoyalty.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CartLoyaltyUpdateArgs>(args: SelectSubset<T, CartLoyaltyUpdateArgs<ExtArgs>>): Prisma__CartLoyaltyClient<$Result.GetResult<Prisma.$CartLoyaltyPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CartLoyalties.
     * @param {CartLoyaltyDeleteManyArgs} args - Arguments to filter CartLoyalties to delete.
     * @example
     * // Delete a few CartLoyalties
     * const { count } = await prisma.cartLoyalty.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CartLoyaltyDeleteManyArgs>(args?: SelectSubset<T, CartLoyaltyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CartLoyalties.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CartLoyaltyUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CartLoyalties
     * const cartLoyalty = await prisma.cartLoyalty.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CartLoyaltyUpdateManyArgs>(args: SelectSubset<T, CartLoyaltyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CartLoyalties and returns the data updated in the database.
     * @param {CartLoyaltyUpdateManyAndReturnArgs} args - Arguments to update many CartLoyalties.
     * @example
     * // Update many CartLoyalties
     * const cartLoyalty = await prisma.cartLoyalty.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more CartLoyalties and only return the `id`
     * const cartLoyaltyWithIdOnly = await prisma.cartLoyalty.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CartLoyaltyUpdateManyAndReturnArgs>(args: SelectSubset<T, CartLoyaltyUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CartLoyaltyPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one CartLoyalty.
     * @param {CartLoyaltyUpsertArgs} args - Arguments to update or create a CartLoyalty.
     * @example
     * // Update or create a CartLoyalty
     * const cartLoyalty = await prisma.cartLoyalty.upsert({
     *   create: {
     *     // ... data to create a CartLoyalty
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CartLoyalty we want to update
     *   }
     * })
     */
    upsert<T extends CartLoyaltyUpsertArgs>(args: SelectSubset<T, CartLoyaltyUpsertArgs<ExtArgs>>): Prisma__CartLoyaltyClient<$Result.GetResult<Prisma.$CartLoyaltyPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CartLoyalties.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CartLoyaltyCountArgs} args - Arguments to filter CartLoyalties to count.
     * @example
     * // Count the number of CartLoyalties
     * const count = await prisma.cartLoyalty.count({
     *   where: {
     *     // ... the filter for the CartLoyalties we want to count
     *   }
     * })
    **/
    count<T extends CartLoyaltyCountArgs>(
      args?: Subset<T, CartLoyaltyCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CartLoyaltyCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CartLoyalty.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CartLoyaltyAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CartLoyaltyAggregateArgs>(args: Subset<T, CartLoyaltyAggregateArgs>): Prisma.PrismaPromise<GetCartLoyaltyAggregateType<T>>

    /**
     * Group by CartLoyalty.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CartLoyaltyGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CartLoyaltyGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CartLoyaltyGroupByArgs['orderBy'] }
        : { orderBy?: CartLoyaltyGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CartLoyaltyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCartLoyaltyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CartLoyalty model
   */
  readonly fields: CartLoyaltyFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CartLoyalty.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CartLoyaltyClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the CartLoyalty model
   */
  interface CartLoyaltyFieldRefs {
    readonly id: FieldRef<"CartLoyalty", 'String'>
    readonly shop: FieldRef<"CartLoyalty", 'String'>
    readonly storefrontToken: FieldRef<"CartLoyalty", 'String'>
    readonly enabled: FieldRef<"CartLoyalty", 'Boolean'>
    readonly earnRate: FieldRef<"CartLoyalty", 'Decimal'>
    readonly minOrderAmount: FieldRef<"CartLoyalty", 'Decimal'>
    readonly maxEarnPoints: FieldRef<"CartLoyalty", 'Int'>
    readonly redeemRate: FieldRef<"CartLoyalty", 'Decimal'>
    readonly minRedeemPoints: FieldRef<"CartLoyalty", 'Int'>
    readonly maxRedeemPoints: FieldRef<"CartLoyalty", 'Int'>
    readonly showInCart: FieldRef<"CartLoyalty", 'Boolean'>
    readonly showInDrawer: FieldRef<"CartLoyalty", 'Boolean'>
    readonly position: FieldRef<"CartLoyalty", 'String'>
    readonly primaryColor: FieldRef<"CartLoyalty", 'String'>
    readonly secondaryColor: FieldRef<"CartLoyalty", 'String'>
    readonly borderRadius: FieldRef<"CartLoyalty", 'Int'>
    readonly customCss: FieldRef<"CartLoyalty", 'String'>
    readonly autoApply: FieldRef<"CartLoyalty", 'Boolean'>
    readonly showIcon: FieldRef<"CartLoyalty", 'Boolean'>
    readonly iconStyle: FieldRef<"CartLoyalty", 'String'>
    readonly earnMessage: FieldRef<"CartLoyalty", 'String'>
    readonly redeemMessage: FieldRef<"CartLoyalty", 'String'>
    readonly successMessage: FieldRef<"CartLoyalty", 'String'>
    readonly excludeProducts: FieldRef<"CartLoyalty", 'String'>
    readonly excludeCollections: FieldRef<"CartLoyalty", 'String'>
    readonly createdAt: FieldRef<"CartLoyalty", 'DateTime'>
    readonly updatedAt: FieldRef<"CartLoyalty", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * CartLoyalty findUnique
   */
  export type CartLoyaltyFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CartLoyalty
     */
    select?: CartLoyaltySelect<ExtArgs> | null
    /**
     * Omit specific fields from the CartLoyalty
     */
    omit?: CartLoyaltyOmit<ExtArgs> | null
    /**
     * Filter, which CartLoyalty to fetch.
     */
    where: CartLoyaltyWhereUniqueInput
  }

  /**
   * CartLoyalty findUniqueOrThrow
   */
  export type CartLoyaltyFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CartLoyalty
     */
    select?: CartLoyaltySelect<ExtArgs> | null
    /**
     * Omit specific fields from the CartLoyalty
     */
    omit?: CartLoyaltyOmit<ExtArgs> | null
    /**
     * Filter, which CartLoyalty to fetch.
     */
    where: CartLoyaltyWhereUniqueInput
  }

  /**
   * CartLoyalty findFirst
   */
  export type CartLoyaltyFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CartLoyalty
     */
    select?: CartLoyaltySelect<ExtArgs> | null
    /**
     * Omit specific fields from the CartLoyalty
     */
    omit?: CartLoyaltyOmit<ExtArgs> | null
    /**
     * Filter, which CartLoyalty to fetch.
     */
    where?: CartLoyaltyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CartLoyalties to fetch.
     */
    orderBy?: CartLoyaltyOrderByWithRelationInput | CartLoyaltyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CartLoyalties.
     */
    cursor?: CartLoyaltyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CartLoyalties from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CartLoyalties.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CartLoyalties.
     */
    distinct?: CartLoyaltyScalarFieldEnum | CartLoyaltyScalarFieldEnum[]
  }

  /**
   * CartLoyalty findFirstOrThrow
   */
  export type CartLoyaltyFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CartLoyalty
     */
    select?: CartLoyaltySelect<ExtArgs> | null
    /**
     * Omit specific fields from the CartLoyalty
     */
    omit?: CartLoyaltyOmit<ExtArgs> | null
    /**
     * Filter, which CartLoyalty to fetch.
     */
    where?: CartLoyaltyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CartLoyalties to fetch.
     */
    orderBy?: CartLoyaltyOrderByWithRelationInput | CartLoyaltyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CartLoyalties.
     */
    cursor?: CartLoyaltyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CartLoyalties from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CartLoyalties.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CartLoyalties.
     */
    distinct?: CartLoyaltyScalarFieldEnum | CartLoyaltyScalarFieldEnum[]
  }

  /**
   * CartLoyalty findMany
   */
  export type CartLoyaltyFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CartLoyalty
     */
    select?: CartLoyaltySelect<ExtArgs> | null
    /**
     * Omit specific fields from the CartLoyalty
     */
    omit?: CartLoyaltyOmit<ExtArgs> | null
    /**
     * Filter, which CartLoyalties to fetch.
     */
    where?: CartLoyaltyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CartLoyalties to fetch.
     */
    orderBy?: CartLoyaltyOrderByWithRelationInput | CartLoyaltyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CartLoyalties.
     */
    cursor?: CartLoyaltyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CartLoyalties from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CartLoyalties.
     */
    skip?: number
    distinct?: CartLoyaltyScalarFieldEnum | CartLoyaltyScalarFieldEnum[]
  }

  /**
   * CartLoyalty create
   */
  export type CartLoyaltyCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CartLoyalty
     */
    select?: CartLoyaltySelect<ExtArgs> | null
    /**
     * Omit specific fields from the CartLoyalty
     */
    omit?: CartLoyaltyOmit<ExtArgs> | null
    /**
     * The data needed to create a CartLoyalty.
     */
    data: XOR<CartLoyaltyCreateInput, CartLoyaltyUncheckedCreateInput>
  }

  /**
   * CartLoyalty createMany
   */
  export type CartLoyaltyCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CartLoyalties.
     */
    data: CartLoyaltyCreateManyInput | CartLoyaltyCreateManyInput[]
  }

  /**
   * CartLoyalty createManyAndReturn
   */
  export type CartLoyaltyCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CartLoyalty
     */
    select?: CartLoyaltySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CartLoyalty
     */
    omit?: CartLoyaltyOmit<ExtArgs> | null
    /**
     * The data used to create many CartLoyalties.
     */
    data: CartLoyaltyCreateManyInput | CartLoyaltyCreateManyInput[]
  }

  /**
   * CartLoyalty update
   */
  export type CartLoyaltyUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CartLoyalty
     */
    select?: CartLoyaltySelect<ExtArgs> | null
    /**
     * Omit specific fields from the CartLoyalty
     */
    omit?: CartLoyaltyOmit<ExtArgs> | null
    /**
     * The data needed to update a CartLoyalty.
     */
    data: XOR<CartLoyaltyUpdateInput, CartLoyaltyUncheckedUpdateInput>
    /**
     * Choose, which CartLoyalty to update.
     */
    where: CartLoyaltyWhereUniqueInput
  }

  /**
   * CartLoyalty updateMany
   */
  export type CartLoyaltyUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CartLoyalties.
     */
    data: XOR<CartLoyaltyUpdateManyMutationInput, CartLoyaltyUncheckedUpdateManyInput>
    /**
     * Filter which CartLoyalties to update
     */
    where?: CartLoyaltyWhereInput
    /**
     * Limit how many CartLoyalties to update.
     */
    limit?: number
  }

  /**
   * CartLoyalty updateManyAndReturn
   */
  export type CartLoyaltyUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CartLoyalty
     */
    select?: CartLoyaltySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CartLoyalty
     */
    omit?: CartLoyaltyOmit<ExtArgs> | null
    /**
     * The data used to update CartLoyalties.
     */
    data: XOR<CartLoyaltyUpdateManyMutationInput, CartLoyaltyUncheckedUpdateManyInput>
    /**
     * Filter which CartLoyalties to update
     */
    where?: CartLoyaltyWhereInput
    /**
     * Limit how many CartLoyalties to update.
     */
    limit?: number
  }

  /**
   * CartLoyalty upsert
   */
  export type CartLoyaltyUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CartLoyalty
     */
    select?: CartLoyaltySelect<ExtArgs> | null
    /**
     * Omit specific fields from the CartLoyalty
     */
    omit?: CartLoyaltyOmit<ExtArgs> | null
    /**
     * The filter to search for the CartLoyalty to update in case it exists.
     */
    where: CartLoyaltyWhereUniqueInput
    /**
     * In case the CartLoyalty found by the `where` argument doesn't exist, create a new CartLoyalty with this data.
     */
    create: XOR<CartLoyaltyCreateInput, CartLoyaltyUncheckedCreateInput>
    /**
     * In case the CartLoyalty was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CartLoyaltyUpdateInput, CartLoyaltyUncheckedUpdateInput>
  }

  /**
   * CartLoyalty delete
   */
  export type CartLoyaltyDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CartLoyalty
     */
    select?: CartLoyaltySelect<ExtArgs> | null
    /**
     * Omit specific fields from the CartLoyalty
     */
    omit?: CartLoyaltyOmit<ExtArgs> | null
    /**
     * Filter which CartLoyalty to delete.
     */
    where: CartLoyaltyWhereUniqueInput
  }

  /**
   * CartLoyalty deleteMany
   */
  export type CartLoyaltyDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CartLoyalties to delete
     */
    where?: CartLoyaltyWhereInput
    /**
     * Limit how many CartLoyalties to delete.
     */
    limit?: number
  }

  /**
   * CartLoyalty without action
   */
  export type CartLoyaltyDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CartLoyalty
     */
    select?: CartLoyaltySelect<ExtArgs> | null
    /**
     * Omit specific fields from the CartLoyalty
     */
    omit?: CartLoyaltyOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const SessionScalarFieldEnum: {
    id: 'id',
    shop: 'shop',
    state: 'state',
    isOnline: 'isOnline',
    scope: 'scope',
    expires: 'expires',
    accessToken: 'accessToken',
    userId: 'userId',
    firstName: 'firstName',
    lastName: 'lastName',
    email: 'email',
    accountOwner: 'accountOwner',
    locale: 'locale',
    collaborator: 'collaborator',
    emailVerified: 'emailVerified',
    refreshToken: 'refreshToken',
    refreshTokenExpires: 'refreshTokenExpires'
  };

  export type SessionScalarFieldEnum = (typeof SessionScalarFieldEnum)[keyof typeof SessionScalarFieldEnum]


  export const SettingsScalarFieldEnum: {
    id: 'id',
    shop: 'shop',
    appEmbed: 'appEmbed',
    redeemInCart: 'redeemInCart',
    dedicatedPage: 'dedicatedPage',
    customerAccounts: 'customerAccounts',
    thankYouPage: 'thankYouPage',
    productPage: 'productPage',
    checkout: 'checkout',
    upsellInCart: 'upsellInCart'
  };

  export type SettingsScalarFieldEnum = (typeof SettingsScalarFieldEnum)[keyof typeof SettingsScalarFieldEnum]


  export const ProgramScalarFieldEnum: {
    id: 'id',
    shop: 'shop',
    type: 'type',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ProgramScalarFieldEnum = (typeof ProgramScalarFieldEnum)[keyof typeof ProgramScalarFieldEnum]


  export const CustomerScalarFieldEnum: {
    id: 'id',
    firstName: 'firstName',
    lastName: 'lastName',
    email: 'email',
    shop: 'shop',
    points: 'points',
    lifetimePoints: 'lifetimePoints',
    tier: 'tier',
    joinedAt: 'joinedAt',
    updatedAt: 'updatedAt',
    ordersCount: 'ordersCount',
    totalSpent: 'totalSpent',
    birthday: 'birthday'
  };

  export type CustomerScalarFieldEnum = (typeof CustomerScalarFieldEnum)[keyof typeof CustomerScalarFieldEnum]


  export const PointTransactionScalarFieldEnum: {
    id: 'id',
    customerId: 'customerId',
    shop: 'shop',
    amount: 'amount',
    type: 'type',
    description: 'description',
    createdAt: 'createdAt',
    expiresAt: 'expiresAt'
  };

  export type PointTransactionScalarFieldEnum = (typeof PointTransactionScalarFieldEnum)[keyof typeof PointTransactionScalarFieldEnum]


  export const ProgramSettingScalarFieldEnum: {
    id: 'id',
    shop: 'shop',
    pointsName: 'pointsName',
    discountCodePrefix: 'discountCodePrefix',
    pointExpiry: 'pointExpiry',
    pointExpiryMonths: 'pointExpiryMonths',
    excludeShipping: 'excludeShipping',
    excludeTaxes: 'excludeTaxes',
    deductPoints: 'deductPoints',
    excludedTags: 'excludedTags',
    maxPointsPerCustomer: 'maxPointsPerCustomer',
    waysToEarn: 'waysToEarn',
    waysToRedeem: 'waysToRedeem',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ProgramSettingScalarFieldEnum = (typeof ProgramSettingScalarFieldEnum)[keyof typeof ProgramSettingScalarFieldEnum]


  export const VipTierScalarFieldEnum: {
    id: 'id',
    shop: 'shop',
    name: 'name',
    description: 'description',
    entryPoints: 'entryPoints',
    icon: 'icon',
    defaultIcon: 'defaultIcon',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type VipTierScalarFieldEnum = (typeof VipTierScalarFieldEnum)[keyof typeof VipTierScalarFieldEnum]


  export const VipBenefitScalarFieldEnum: {
    id: 'id',
    tierId: 'tierId',
    type: 'type',
    value: 'value',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type VipBenefitScalarFieldEnum = (typeof VipBenefitScalarFieldEnum)[keyof typeof VipBenefitScalarFieldEnum]


  export const ReferralSettingScalarFieldEnum: {
    id: 'id',
    shop: 'shop',
    status: 'status',
    friendReward: 'friendReward',
    referrerReward: 'referrerReward',
    accountStatus: 'accountStatus',
    shareFacebook: 'shareFacebook',
    shareTwitter: 'shareTwitter',
    shareEmail: 'shareEmail',
    emailSubject: 'emailSubject',
    shareMessage: 'shareMessage',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ReferralSettingScalarFieldEnum = (typeof ReferralSettingScalarFieldEnum)[keyof typeof ReferralSettingScalarFieldEnum]


  export const TranslationScalarFieldEnum: {
    id: 'id',
    shop: 'shop',
    locale: 'locale',
    key: 'key',
    value: 'value',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type TranslationScalarFieldEnum = (typeof TranslationScalarFieldEnum)[keyof typeof TranslationScalarFieldEnum]


  export const CartLoyaltyScalarFieldEnum: {
    id: 'id',
    shop: 'shop',
    storefrontToken: 'storefrontToken',
    enabled: 'enabled',
    earnRate: 'earnRate',
    minOrderAmount: 'minOrderAmount',
    maxEarnPoints: 'maxEarnPoints',
    redeemRate: 'redeemRate',
    minRedeemPoints: 'minRedeemPoints',
    maxRedeemPoints: 'maxRedeemPoints',
    showInCart: 'showInCart',
    showInDrawer: 'showInDrawer',
    position: 'position',
    primaryColor: 'primaryColor',
    secondaryColor: 'secondaryColor',
    borderRadius: 'borderRadius',
    customCss: 'customCss',
    autoApply: 'autoApply',
    showIcon: 'showIcon',
    iconStyle: 'iconStyle',
    earnMessage: 'earnMessage',
    redeemMessage: 'redeemMessage',
    successMessage: 'successMessage',
    excludeProducts: 'excludeProducts',
    excludeCollections: 'excludeCollections',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type CartLoyaltyScalarFieldEnum = (typeof CartLoyaltyScalarFieldEnum)[keyof typeof CartLoyaltyScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'BigInt'
   */
  export type BigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type SessionWhereInput = {
    AND?: SessionWhereInput | SessionWhereInput[]
    OR?: SessionWhereInput[]
    NOT?: SessionWhereInput | SessionWhereInput[]
    id?: StringFilter<"Session"> | string
    shop?: StringFilter<"Session"> | string
    state?: StringFilter<"Session"> | string
    isOnline?: BoolFilter<"Session"> | boolean
    scope?: StringNullableFilter<"Session"> | string | null
    expires?: DateTimeNullableFilter<"Session"> | Date | string | null
    accessToken?: StringFilter<"Session"> | string
    userId?: BigIntNullableFilter<"Session"> | bigint | number | null
    firstName?: StringNullableFilter<"Session"> | string | null
    lastName?: StringNullableFilter<"Session"> | string | null
    email?: StringNullableFilter<"Session"> | string | null
    accountOwner?: BoolFilter<"Session"> | boolean
    locale?: StringNullableFilter<"Session"> | string | null
    collaborator?: BoolNullableFilter<"Session"> | boolean | null
    emailVerified?: BoolNullableFilter<"Session"> | boolean | null
    refreshToken?: StringNullableFilter<"Session"> | string | null
    refreshTokenExpires?: DateTimeNullableFilter<"Session"> | Date | string | null
  }

  export type SessionOrderByWithRelationInput = {
    id?: SortOrder
    shop?: SortOrder
    state?: SortOrder
    isOnline?: SortOrder
    scope?: SortOrderInput | SortOrder
    expires?: SortOrderInput | SortOrder
    accessToken?: SortOrder
    userId?: SortOrderInput | SortOrder
    firstName?: SortOrderInput | SortOrder
    lastName?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    accountOwner?: SortOrder
    locale?: SortOrderInput | SortOrder
    collaborator?: SortOrderInput | SortOrder
    emailVerified?: SortOrderInput | SortOrder
    refreshToken?: SortOrderInput | SortOrder
    refreshTokenExpires?: SortOrderInput | SortOrder
  }

  export type SessionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SessionWhereInput | SessionWhereInput[]
    OR?: SessionWhereInput[]
    NOT?: SessionWhereInput | SessionWhereInput[]
    shop?: StringFilter<"Session"> | string
    state?: StringFilter<"Session"> | string
    isOnline?: BoolFilter<"Session"> | boolean
    scope?: StringNullableFilter<"Session"> | string | null
    expires?: DateTimeNullableFilter<"Session"> | Date | string | null
    accessToken?: StringFilter<"Session"> | string
    userId?: BigIntNullableFilter<"Session"> | bigint | number | null
    firstName?: StringNullableFilter<"Session"> | string | null
    lastName?: StringNullableFilter<"Session"> | string | null
    email?: StringNullableFilter<"Session"> | string | null
    accountOwner?: BoolFilter<"Session"> | boolean
    locale?: StringNullableFilter<"Session"> | string | null
    collaborator?: BoolNullableFilter<"Session"> | boolean | null
    emailVerified?: BoolNullableFilter<"Session"> | boolean | null
    refreshToken?: StringNullableFilter<"Session"> | string | null
    refreshTokenExpires?: DateTimeNullableFilter<"Session"> | Date | string | null
  }, "id">

  export type SessionOrderByWithAggregationInput = {
    id?: SortOrder
    shop?: SortOrder
    state?: SortOrder
    isOnline?: SortOrder
    scope?: SortOrderInput | SortOrder
    expires?: SortOrderInput | SortOrder
    accessToken?: SortOrder
    userId?: SortOrderInput | SortOrder
    firstName?: SortOrderInput | SortOrder
    lastName?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    accountOwner?: SortOrder
    locale?: SortOrderInput | SortOrder
    collaborator?: SortOrderInput | SortOrder
    emailVerified?: SortOrderInput | SortOrder
    refreshToken?: SortOrderInput | SortOrder
    refreshTokenExpires?: SortOrderInput | SortOrder
    _count?: SessionCountOrderByAggregateInput
    _avg?: SessionAvgOrderByAggregateInput
    _max?: SessionMaxOrderByAggregateInput
    _min?: SessionMinOrderByAggregateInput
    _sum?: SessionSumOrderByAggregateInput
  }

  export type SessionScalarWhereWithAggregatesInput = {
    AND?: SessionScalarWhereWithAggregatesInput | SessionScalarWhereWithAggregatesInput[]
    OR?: SessionScalarWhereWithAggregatesInput[]
    NOT?: SessionScalarWhereWithAggregatesInput | SessionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Session"> | string
    shop?: StringWithAggregatesFilter<"Session"> | string
    state?: StringWithAggregatesFilter<"Session"> | string
    isOnline?: BoolWithAggregatesFilter<"Session"> | boolean
    scope?: StringNullableWithAggregatesFilter<"Session"> | string | null
    expires?: DateTimeNullableWithAggregatesFilter<"Session"> | Date | string | null
    accessToken?: StringWithAggregatesFilter<"Session"> | string
    userId?: BigIntNullableWithAggregatesFilter<"Session"> | bigint | number | null
    firstName?: StringNullableWithAggregatesFilter<"Session"> | string | null
    lastName?: StringNullableWithAggregatesFilter<"Session"> | string | null
    email?: StringNullableWithAggregatesFilter<"Session"> | string | null
    accountOwner?: BoolWithAggregatesFilter<"Session"> | boolean
    locale?: StringNullableWithAggregatesFilter<"Session"> | string | null
    collaborator?: BoolNullableWithAggregatesFilter<"Session"> | boolean | null
    emailVerified?: BoolNullableWithAggregatesFilter<"Session"> | boolean | null
    refreshToken?: StringNullableWithAggregatesFilter<"Session"> | string | null
    refreshTokenExpires?: DateTimeNullableWithAggregatesFilter<"Session"> | Date | string | null
  }

  export type SettingsWhereInput = {
    AND?: SettingsWhereInput | SettingsWhereInput[]
    OR?: SettingsWhereInput[]
    NOT?: SettingsWhereInput | SettingsWhereInput[]
    id?: IntFilter<"Settings"> | number
    shop?: StringFilter<"Settings"> | string
    appEmbed?: BoolFilter<"Settings"> | boolean
    redeemInCart?: BoolFilter<"Settings"> | boolean
    dedicatedPage?: BoolFilter<"Settings"> | boolean
    customerAccounts?: BoolFilter<"Settings"> | boolean
    thankYouPage?: BoolFilter<"Settings"> | boolean
    productPage?: BoolFilter<"Settings"> | boolean
    checkout?: BoolFilter<"Settings"> | boolean
    upsellInCart?: BoolFilter<"Settings"> | boolean
  }

  export type SettingsOrderByWithRelationInput = {
    id?: SortOrder
    shop?: SortOrder
    appEmbed?: SortOrder
    redeemInCart?: SortOrder
    dedicatedPage?: SortOrder
    customerAccounts?: SortOrder
    thankYouPage?: SortOrder
    productPage?: SortOrder
    checkout?: SortOrder
    upsellInCart?: SortOrder
  }

  export type SettingsWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    shop?: string
    AND?: SettingsWhereInput | SettingsWhereInput[]
    OR?: SettingsWhereInput[]
    NOT?: SettingsWhereInput | SettingsWhereInput[]
    appEmbed?: BoolFilter<"Settings"> | boolean
    redeemInCart?: BoolFilter<"Settings"> | boolean
    dedicatedPage?: BoolFilter<"Settings"> | boolean
    customerAccounts?: BoolFilter<"Settings"> | boolean
    thankYouPage?: BoolFilter<"Settings"> | boolean
    productPage?: BoolFilter<"Settings"> | boolean
    checkout?: BoolFilter<"Settings"> | boolean
    upsellInCart?: BoolFilter<"Settings"> | boolean
  }, "id" | "shop">

  export type SettingsOrderByWithAggregationInput = {
    id?: SortOrder
    shop?: SortOrder
    appEmbed?: SortOrder
    redeemInCart?: SortOrder
    dedicatedPage?: SortOrder
    customerAccounts?: SortOrder
    thankYouPage?: SortOrder
    productPage?: SortOrder
    checkout?: SortOrder
    upsellInCart?: SortOrder
    _count?: SettingsCountOrderByAggregateInput
    _avg?: SettingsAvgOrderByAggregateInput
    _max?: SettingsMaxOrderByAggregateInput
    _min?: SettingsMinOrderByAggregateInput
    _sum?: SettingsSumOrderByAggregateInput
  }

  export type SettingsScalarWhereWithAggregatesInput = {
    AND?: SettingsScalarWhereWithAggregatesInput | SettingsScalarWhereWithAggregatesInput[]
    OR?: SettingsScalarWhereWithAggregatesInput[]
    NOT?: SettingsScalarWhereWithAggregatesInput | SettingsScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Settings"> | number
    shop?: StringWithAggregatesFilter<"Settings"> | string
    appEmbed?: BoolWithAggregatesFilter<"Settings"> | boolean
    redeemInCart?: BoolWithAggregatesFilter<"Settings"> | boolean
    dedicatedPage?: BoolWithAggregatesFilter<"Settings"> | boolean
    customerAccounts?: BoolWithAggregatesFilter<"Settings"> | boolean
    thankYouPage?: BoolWithAggregatesFilter<"Settings"> | boolean
    productPage?: BoolWithAggregatesFilter<"Settings"> | boolean
    checkout?: BoolWithAggregatesFilter<"Settings"> | boolean
    upsellInCart?: BoolWithAggregatesFilter<"Settings"> | boolean
  }

  export type ProgramWhereInput = {
    AND?: ProgramWhereInput | ProgramWhereInput[]
    OR?: ProgramWhereInput[]
    NOT?: ProgramWhereInput | ProgramWhereInput[]
    id?: IntFilter<"Program"> | number
    shop?: StringFilter<"Program"> | string
    type?: StringFilter<"Program"> | string
    status?: StringFilter<"Program"> | string
    createdAt?: DateTimeFilter<"Program"> | Date | string
    updatedAt?: DateTimeFilter<"Program"> | Date | string
  }

  export type ProgramOrderByWithRelationInput = {
    id?: SortOrder
    shop?: SortOrder
    type?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProgramWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    shop_type?: ProgramShopTypeCompoundUniqueInput
    AND?: ProgramWhereInput | ProgramWhereInput[]
    OR?: ProgramWhereInput[]
    NOT?: ProgramWhereInput | ProgramWhereInput[]
    shop?: StringFilter<"Program"> | string
    type?: StringFilter<"Program"> | string
    status?: StringFilter<"Program"> | string
    createdAt?: DateTimeFilter<"Program"> | Date | string
    updatedAt?: DateTimeFilter<"Program"> | Date | string
  }, "id" | "shop_type">

  export type ProgramOrderByWithAggregationInput = {
    id?: SortOrder
    shop?: SortOrder
    type?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ProgramCountOrderByAggregateInput
    _avg?: ProgramAvgOrderByAggregateInput
    _max?: ProgramMaxOrderByAggregateInput
    _min?: ProgramMinOrderByAggregateInput
    _sum?: ProgramSumOrderByAggregateInput
  }

  export type ProgramScalarWhereWithAggregatesInput = {
    AND?: ProgramScalarWhereWithAggregatesInput | ProgramScalarWhereWithAggregatesInput[]
    OR?: ProgramScalarWhereWithAggregatesInput[]
    NOT?: ProgramScalarWhereWithAggregatesInput | ProgramScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Program"> | number
    shop?: StringWithAggregatesFilter<"Program"> | string
    type?: StringWithAggregatesFilter<"Program"> | string
    status?: StringWithAggregatesFilter<"Program"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Program"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Program"> | Date | string
  }

  export type CustomerWhereInput = {
    AND?: CustomerWhereInput | CustomerWhereInput[]
    OR?: CustomerWhereInput[]
    NOT?: CustomerWhereInput | CustomerWhereInput[]
    id?: StringFilter<"Customer"> | string
    firstName?: StringNullableFilter<"Customer"> | string | null
    lastName?: StringNullableFilter<"Customer"> | string | null
    email?: StringNullableFilter<"Customer"> | string | null
    shop?: StringFilter<"Customer"> | string
    points?: IntFilter<"Customer"> | number
    lifetimePoints?: IntFilter<"Customer"> | number
    tier?: StringFilter<"Customer"> | string
    joinedAt?: DateTimeFilter<"Customer"> | Date | string
    updatedAt?: DateTimeFilter<"Customer"> | Date | string
    ordersCount?: IntFilter<"Customer"> | number
    totalSpent?: DecimalFilter<"Customer"> | Decimal | DecimalJsLike | number | string
    birthday?: StringNullableFilter<"Customer"> | string | null
    transactions?: PointTransactionListRelationFilter
  }

  export type CustomerOrderByWithRelationInput = {
    id?: SortOrder
    firstName?: SortOrderInput | SortOrder
    lastName?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    shop?: SortOrder
    points?: SortOrder
    lifetimePoints?: SortOrder
    tier?: SortOrder
    joinedAt?: SortOrder
    updatedAt?: SortOrder
    ordersCount?: SortOrder
    totalSpent?: SortOrder
    birthday?: SortOrderInput | SortOrder
    transactions?: PointTransactionOrderByRelationAggregateInput
  }

  export type CustomerWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CustomerWhereInput | CustomerWhereInput[]
    OR?: CustomerWhereInput[]
    NOT?: CustomerWhereInput | CustomerWhereInput[]
    firstName?: StringNullableFilter<"Customer"> | string | null
    lastName?: StringNullableFilter<"Customer"> | string | null
    email?: StringNullableFilter<"Customer"> | string | null
    shop?: StringFilter<"Customer"> | string
    points?: IntFilter<"Customer"> | number
    lifetimePoints?: IntFilter<"Customer"> | number
    tier?: StringFilter<"Customer"> | string
    joinedAt?: DateTimeFilter<"Customer"> | Date | string
    updatedAt?: DateTimeFilter<"Customer"> | Date | string
    ordersCount?: IntFilter<"Customer"> | number
    totalSpent?: DecimalFilter<"Customer"> | Decimal | DecimalJsLike | number | string
    birthday?: StringNullableFilter<"Customer"> | string | null
    transactions?: PointTransactionListRelationFilter
  }, "id">

  export type CustomerOrderByWithAggregationInput = {
    id?: SortOrder
    firstName?: SortOrderInput | SortOrder
    lastName?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    shop?: SortOrder
    points?: SortOrder
    lifetimePoints?: SortOrder
    tier?: SortOrder
    joinedAt?: SortOrder
    updatedAt?: SortOrder
    ordersCount?: SortOrder
    totalSpent?: SortOrder
    birthday?: SortOrderInput | SortOrder
    _count?: CustomerCountOrderByAggregateInput
    _avg?: CustomerAvgOrderByAggregateInput
    _max?: CustomerMaxOrderByAggregateInput
    _min?: CustomerMinOrderByAggregateInput
    _sum?: CustomerSumOrderByAggregateInput
  }

  export type CustomerScalarWhereWithAggregatesInput = {
    AND?: CustomerScalarWhereWithAggregatesInput | CustomerScalarWhereWithAggregatesInput[]
    OR?: CustomerScalarWhereWithAggregatesInput[]
    NOT?: CustomerScalarWhereWithAggregatesInput | CustomerScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Customer"> | string
    firstName?: StringNullableWithAggregatesFilter<"Customer"> | string | null
    lastName?: StringNullableWithAggregatesFilter<"Customer"> | string | null
    email?: StringNullableWithAggregatesFilter<"Customer"> | string | null
    shop?: StringWithAggregatesFilter<"Customer"> | string
    points?: IntWithAggregatesFilter<"Customer"> | number
    lifetimePoints?: IntWithAggregatesFilter<"Customer"> | number
    tier?: StringWithAggregatesFilter<"Customer"> | string
    joinedAt?: DateTimeWithAggregatesFilter<"Customer"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Customer"> | Date | string
    ordersCount?: IntWithAggregatesFilter<"Customer"> | number
    totalSpent?: DecimalWithAggregatesFilter<"Customer"> | Decimal | DecimalJsLike | number | string
    birthday?: StringNullableWithAggregatesFilter<"Customer"> | string | null
  }

  export type PointTransactionWhereInput = {
    AND?: PointTransactionWhereInput | PointTransactionWhereInput[]
    OR?: PointTransactionWhereInput[]
    NOT?: PointTransactionWhereInput | PointTransactionWhereInput[]
    id?: IntFilter<"PointTransaction"> | number
    customerId?: StringFilter<"PointTransaction"> | string
    shop?: StringFilter<"PointTransaction"> | string
    amount?: IntFilter<"PointTransaction"> | number
    type?: StringFilter<"PointTransaction"> | string
    description?: StringNullableFilter<"PointTransaction"> | string | null
    createdAt?: DateTimeFilter<"PointTransaction"> | Date | string
    expiresAt?: DateTimeNullableFilter<"PointTransaction"> | Date | string | null
    customer?: XOR<CustomerScalarRelationFilter, CustomerWhereInput>
  }

  export type PointTransactionOrderByWithRelationInput = {
    id?: SortOrder
    customerId?: SortOrder
    shop?: SortOrder
    amount?: SortOrder
    type?: SortOrder
    description?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    expiresAt?: SortOrderInput | SortOrder
    customer?: CustomerOrderByWithRelationInput
  }

  export type PointTransactionWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: PointTransactionWhereInput | PointTransactionWhereInput[]
    OR?: PointTransactionWhereInput[]
    NOT?: PointTransactionWhereInput | PointTransactionWhereInput[]
    customerId?: StringFilter<"PointTransaction"> | string
    shop?: StringFilter<"PointTransaction"> | string
    amount?: IntFilter<"PointTransaction"> | number
    type?: StringFilter<"PointTransaction"> | string
    description?: StringNullableFilter<"PointTransaction"> | string | null
    createdAt?: DateTimeFilter<"PointTransaction"> | Date | string
    expiresAt?: DateTimeNullableFilter<"PointTransaction"> | Date | string | null
    customer?: XOR<CustomerScalarRelationFilter, CustomerWhereInput>
  }, "id">

  export type PointTransactionOrderByWithAggregationInput = {
    id?: SortOrder
    customerId?: SortOrder
    shop?: SortOrder
    amount?: SortOrder
    type?: SortOrder
    description?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    expiresAt?: SortOrderInput | SortOrder
    _count?: PointTransactionCountOrderByAggregateInput
    _avg?: PointTransactionAvgOrderByAggregateInput
    _max?: PointTransactionMaxOrderByAggregateInput
    _min?: PointTransactionMinOrderByAggregateInput
    _sum?: PointTransactionSumOrderByAggregateInput
  }

  export type PointTransactionScalarWhereWithAggregatesInput = {
    AND?: PointTransactionScalarWhereWithAggregatesInput | PointTransactionScalarWhereWithAggregatesInput[]
    OR?: PointTransactionScalarWhereWithAggregatesInput[]
    NOT?: PointTransactionScalarWhereWithAggregatesInput | PointTransactionScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"PointTransaction"> | number
    customerId?: StringWithAggregatesFilter<"PointTransaction"> | string
    shop?: StringWithAggregatesFilter<"PointTransaction"> | string
    amount?: IntWithAggregatesFilter<"PointTransaction"> | number
    type?: StringWithAggregatesFilter<"PointTransaction"> | string
    description?: StringNullableWithAggregatesFilter<"PointTransaction"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"PointTransaction"> | Date | string
    expiresAt?: DateTimeNullableWithAggregatesFilter<"PointTransaction"> | Date | string | null
  }

  export type ProgramSettingWhereInput = {
    AND?: ProgramSettingWhereInput | ProgramSettingWhereInput[]
    OR?: ProgramSettingWhereInput[]
    NOT?: ProgramSettingWhereInput | ProgramSettingWhereInput[]
    id?: IntFilter<"ProgramSetting"> | number
    shop?: StringFilter<"ProgramSetting"> | string
    pointsName?: StringFilter<"ProgramSetting"> | string
    discountCodePrefix?: StringFilter<"ProgramSetting"> | string
    pointExpiry?: StringFilter<"ProgramSetting"> | string
    pointExpiryMonths?: IntNullableFilter<"ProgramSetting"> | number | null
    excludeShipping?: BoolFilter<"ProgramSetting"> | boolean
    excludeTaxes?: BoolFilter<"ProgramSetting"> | boolean
    deductPoints?: StringFilter<"ProgramSetting"> | string
    excludedTags?: StringNullableFilter<"ProgramSetting"> | string | null
    maxPointsPerCustomer?: IntNullableFilter<"ProgramSetting"> | number | null
    waysToEarn?: StringNullableFilter<"ProgramSetting"> | string | null
    waysToRedeem?: StringNullableFilter<"ProgramSetting"> | string | null
    createdAt?: DateTimeFilter<"ProgramSetting"> | Date | string
    updatedAt?: DateTimeFilter<"ProgramSetting"> | Date | string
  }

  export type ProgramSettingOrderByWithRelationInput = {
    id?: SortOrder
    shop?: SortOrder
    pointsName?: SortOrder
    discountCodePrefix?: SortOrder
    pointExpiry?: SortOrder
    pointExpiryMonths?: SortOrderInput | SortOrder
    excludeShipping?: SortOrder
    excludeTaxes?: SortOrder
    deductPoints?: SortOrder
    excludedTags?: SortOrderInput | SortOrder
    maxPointsPerCustomer?: SortOrderInput | SortOrder
    waysToEarn?: SortOrderInput | SortOrder
    waysToRedeem?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProgramSettingWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    shop?: string
    AND?: ProgramSettingWhereInput | ProgramSettingWhereInput[]
    OR?: ProgramSettingWhereInput[]
    NOT?: ProgramSettingWhereInput | ProgramSettingWhereInput[]
    pointsName?: StringFilter<"ProgramSetting"> | string
    discountCodePrefix?: StringFilter<"ProgramSetting"> | string
    pointExpiry?: StringFilter<"ProgramSetting"> | string
    pointExpiryMonths?: IntNullableFilter<"ProgramSetting"> | number | null
    excludeShipping?: BoolFilter<"ProgramSetting"> | boolean
    excludeTaxes?: BoolFilter<"ProgramSetting"> | boolean
    deductPoints?: StringFilter<"ProgramSetting"> | string
    excludedTags?: StringNullableFilter<"ProgramSetting"> | string | null
    maxPointsPerCustomer?: IntNullableFilter<"ProgramSetting"> | number | null
    waysToEarn?: StringNullableFilter<"ProgramSetting"> | string | null
    waysToRedeem?: StringNullableFilter<"ProgramSetting"> | string | null
    createdAt?: DateTimeFilter<"ProgramSetting"> | Date | string
    updatedAt?: DateTimeFilter<"ProgramSetting"> | Date | string
  }, "id" | "shop">

  export type ProgramSettingOrderByWithAggregationInput = {
    id?: SortOrder
    shop?: SortOrder
    pointsName?: SortOrder
    discountCodePrefix?: SortOrder
    pointExpiry?: SortOrder
    pointExpiryMonths?: SortOrderInput | SortOrder
    excludeShipping?: SortOrder
    excludeTaxes?: SortOrder
    deductPoints?: SortOrder
    excludedTags?: SortOrderInput | SortOrder
    maxPointsPerCustomer?: SortOrderInput | SortOrder
    waysToEarn?: SortOrderInput | SortOrder
    waysToRedeem?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ProgramSettingCountOrderByAggregateInput
    _avg?: ProgramSettingAvgOrderByAggregateInput
    _max?: ProgramSettingMaxOrderByAggregateInput
    _min?: ProgramSettingMinOrderByAggregateInput
    _sum?: ProgramSettingSumOrderByAggregateInput
  }

  export type ProgramSettingScalarWhereWithAggregatesInput = {
    AND?: ProgramSettingScalarWhereWithAggregatesInput | ProgramSettingScalarWhereWithAggregatesInput[]
    OR?: ProgramSettingScalarWhereWithAggregatesInput[]
    NOT?: ProgramSettingScalarWhereWithAggregatesInput | ProgramSettingScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"ProgramSetting"> | number
    shop?: StringWithAggregatesFilter<"ProgramSetting"> | string
    pointsName?: StringWithAggregatesFilter<"ProgramSetting"> | string
    discountCodePrefix?: StringWithAggregatesFilter<"ProgramSetting"> | string
    pointExpiry?: StringWithAggregatesFilter<"ProgramSetting"> | string
    pointExpiryMonths?: IntNullableWithAggregatesFilter<"ProgramSetting"> | number | null
    excludeShipping?: BoolWithAggregatesFilter<"ProgramSetting"> | boolean
    excludeTaxes?: BoolWithAggregatesFilter<"ProgramSetting"> | boolean
    deductPoints?: StringWithAggregatesFilter<"ProgramSetting"> | string
    excludedTags?: StringNullableWithAggregatesFilter<"ProgramSetting"> | string | null
    maxPointsPerCustomer?: IntNullableWithAggregatesFilter<"ProgramSetting"> | number | null
    waysToEarn?: StringNullableWithAggregatesFilter<"ProgramSetting"> | string | null
    waysToRedeem?: StringNullableWithAggregatesFilter<"ProgramSetting"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"ProgramSetting"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"ProgramSetting"> | Date | string
  }

  export type VipTierWhereInput = {
    AND?: VipTierWhereInput | VipTierWhereInput[]
    OR?: VipTierWhereInput[]
    NOT?: VipTierWhereInput | VipTierWhereInput[]
    id?: StringFilter<"VipTier"> | string
    shop?: StringFilter<"VipTier"> | string
    name?: StringFilter<"VipTier"> | string
    description?: StringNullableFilter<"VipTier"> | string | null
    entryPoints?: IntFilter<"VipTier"> | number
    icon?: StringNullableFilter<"VipTier"> | string | null
    defaultIcon?: StringNullableFilter<"VipTier"> | string | null
    createdAt?: DateTimeFilter<"VipTier"> | Date | string
    updatedAt?: DateTimeFilter<"VipTier"> | Date | string
    benefits?: VipBenefitListRelationFilter
  }

  export type VipTierOrderByWithRelationInput = {
    id?: SortOrder
    shop?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    entryPoints?: SortOrder
    icon?: SortOrderInput | SortOrder
    defaultIcon?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    benefits?: VipBenefitOrderByRelationAggregateInput
  }

  export type VipTierWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    shop_name?: VipTierShopNameCompoundUniqueInput
    AND?: VipTierWhereInput | VipTierWhereInput[]
    OR?: VipTierWhereInput[]
    NOT?: VipTierWhereInput | VipTierWhereInput[]
    shop?: StringFilter<"VipTier"> | string
    name?: StringFilter<"VipTier"> | string
    description?: StringNullableFilter<"VipTier"> | string | null
    entryPoints?: IntFilter<"VipTier"> | number
    icon?: StringNullableFilter<"VipTier"> | string | null
    defaultIcon?: StringNullableFilter<"VipTier"> | string | null
    createdAt?: DateTimeFilter<"VipTier"> | Date | string
    updatedAt?: DateTimeFilter<"VipTier"> | Date | string
    benefits?: VipBenefitListRelationFilter
  }, "id" | "shop_name">

  export type VipTierOrderByWithAggregationInput = {
    id?: SortOrder
    shop?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    entryPoints?: SortOrder
    icon?: SortOrderInput | SortOrder
    defaultIcon?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: VipTierCountOrderByAggregateInput
    _avg?: VipTierAvgOrderByAggregateInput
    _max?: VipTierMaxOrderByAggregateInput
    _min?: VipTierMinOrderByAggregateInput
    _sum?: VipTierSumOrderByAggregateInput
  }

  export type VipTierScalarWhereWithAggregatesInput = {
    AND?: VipTierScalarWhereWithAggregatesInput | VipTierScalarWhereWithAggregatesInput[]
    OR?: VipTierScalarWhereWithAggregatesInput[]
    NOT?: VipTierScalarWhereWithAggregatesInput | VipTierScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"VipTier"> | string
    shop?: StringWithAggregatesFilter<"VipTier"> | string
    name?: StringWithAggregatesFilter<"VipTier"> | string
    description?: StringNullableWithAggregatesFilter<"VipTier"> | string | null
    entryPoints?: IntWithAggregatesFilter<"VipTier"> | number
    icon?: StringNullableWithAggregatesFilter<"VipTier"> | string | null
    defaultIcon?: StringNullableWithAggregatesFilter<"VipTier"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"VipTier"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"VipTier"> | Date | string
  }

  export type VipBenefitWhereInput = {
    AND?: VipBenefitWhereInput | VipBenefitWhereInput[]
    OR?: VipBenefitWhereInput[]
    NOT?: VipBenefitWhereInput | VipBenefitWhereInput[]
    id?: StringFilter<"VipBenefit"> | string
    tierId?: StringFilter<"VipBenefit"> | string
    type?: StringFilter<"VipBenefit"> | string
    value?: StringNullableFilter<"VipBenefit"> | string | null
    createdAt?: DateTimeFilter<"VipBenefit"> | Date | string
    updatedAt?: DateTimeFilter<"VipBenefit"> | Date | string
    tier?: XOR<VipTierScalarRelationFilter, VipTierWhereInput>
  }

  export type VipBenefitOrderByWithRelationInput = {
    id?: SortOrder
    tierId?: SortOrder
    type?: SortOrder
    value?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    tier?: VipTierOrderByWithRelationInput
  }

  export type VipBenefitWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: VipBenefitWhereInput | VipBenefitWhereInput[]
    OR?: VipBenefitWhereInput[]
    NOT?: VipBenefitWhereInput | VipBenefitWhereInput[]
    tierId?: StringFilter<"VipBenefit"> | string
    type?: StringFilter<"VipBenefit"> | string
    value?: StringNullableFilter<"VipBenefit"> | string | null
    createdAt?: DateTimeFilter<"VipBenefit"> | Date | string
    updatedAt?: DateTimeFilter<"VipBenefit"> | Date | string
    tier?: XOR<VipTierScalarRelationFilter, VipTierWhereInput>
  }, "id">

  export type VipBenefitOrderByWithAggregationInput = {
    id?: SortOrder
    tierId?: SortOrder
    type?: SortOrder
    value?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: VipBenefitCountOrderByAggregateInput
    _max?: VipBenefitMaxOrderByAggregateInput
    _min?: VipBenefitMinOrderByAggregateInput
  }

  export type VipBenefitScalarWhereWithAggregatesInput = {
    AND?: VipBenefitScalarWhereWithAggregatesInput | VipBenefitScalarWhereWithAggregatesInput[]
    OR?: VipBenefitScalarWhereWithAggregatesInput[]
    NOT?: VipBenefitScalarWhereWithAggregatesInput | VipBenefitScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"VipBenefit"> | string
    tierId?: StringWithAggregatesFilter<"VipBenefit"> | string
    type?: StringWithAggregatesFilter<"VipBenefit"> | string
    value?: StringNullableWithAggregatesFilter<"VipBenefit"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"VipBenefit"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"VipBenefit"> | Date | string
  }

  export type ReferralSettingWhereInput = {
    AND?: ReferralSettingWhereInput | ReferralSettingWhereInput[]
    OR?: ReferralSettingWhereInput[]
    NOT?: ReferralSettingWhereInput | ReferralSettingWhereInput[]
    id?: IntFilter<"ReferralSetting"> | number
    shop?: StringFilter<"ReferralSetting"> | string
    status?: StringFilter<"ReferralSetting"> | string
    friendReward?: StringNullableFilter<"ReferralSetting"> | string | null
    referrerReward?: StringNullableFilter<"ReferralSetting"> | string | null
    accountStatus?: StringFilter<"ReferralSetting"> | string
    shareFacebook?: BoolFilter<"ReferralSetting"> | boolean
    shareTwitter?: BoolFilter<"ReferralSetting"> | boolean
    shareEmail?: BoolFilter<"ReferralSetting"> | boolean
    emailSubject?: StringNullableFilter<"ReferralSetting"> | string | null
    shareMessage?: StringNullableFilter<"ReferralSetting"> | string | null
    createdAt?: DateTimeFilter<"ReferralSetting"> | Date | string
    updatedAt?: DateTimeFilter<"ReferralSetting"> | Date | string
  }

  export type ReferralSettingOrderByWithRelationInput = {
    id?: SortOrder
    shop?: SortOrder
    status?: SortOrder
    friendReward?: SortOrderInput | SortOrder
    referrerReward?: SortOrderInput | SortOrder
    accountStatus?: SortOrder
    shareFacebook?: SortOrder
    shareTwitter?: SortOrder
    shareEmail?: SortOrder
    emailSubject?: SortOrderInput | SortOrder
    shareMessage?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ReferralSettingWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    shop?: string
    AND?: ReferralSettingWhereInput | ReferralSettingWhereInput[]
    OR?: ReferralSettingWhereInput[]
    NOT?: ReferralSettingWhereInput | ReferralSettingWhereInput[]
    status?: StringFilter<"ReferralSetting"> | string
    friendReward?: StringNullableFilter<"ReferralSetting"> | string | null
    referrerReward?: StringNullableFilter<"ReferralSetting"> | string | null
    accountStatus?: StringFilter<"ReferralSetting"> | string
    shareFacebook?: BoolFilter<"ReferralSetting"> | boolean
    shareTwitter?: BoolFilter<"ReferralSetting"> | boolean
    shareEmail?: BoolFilter<"ReferralSetting"> | boolean
    emailSubject?: StringNullableFilter<"ReferralSetting"> | string | null
    shareMessage?: StringNullableFilter<"ReferralSetting"> | string | null
    createdAt?: DateTimeFilter<"ReferralSetting"> | Date | string
    updatedAt?: DateTimeFilter<"ReferralSetting"> | Date | string
  }, "id" | "shop">

  export type ReferralSettingOrderByWithAggregationInput = {
    id?: SortOrder
    shop?: SortOrder
    status?: SortOrder
    friendReward?: SortOrderInput | SortOrder
    referrerReward?: SortOrderInput | SortOrder
    accountStatus?: SortOrder
    shareFacebook?: SortOrder
    shareTwitter?: SortOrder
    shareEmail?: SortOrder
    emailSubject?: SortOrderInput | SortOrder
    shareMessage?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ReferralSettingCountOrderByAggregateInput
    _avg?: ReferralSettingAvgOrderByAggregateInput
    _max?: ReferralSettingMaxOrderByAggregateInput
    _min?: ReferralSettingMinOrderByAggregateInput
    _sum?: ReferralSettingSumOrderByAggregateInput
  }

  export type ReferralSettingScalarWhereWithAggregatesInput = {
    AND?: ReferralSettingScalarWhereWithAggregatesInput | ReferralSettingScalarWhereWithAggregatesInput[]
    OR?: ReferralSettingScalarWhereWithAggregatesInput[]
    NOT?: ReferralSettingScalarWhereWithAggregatesInput | ReferralSettingScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"ReferralSetting"> | number
    shop?: StringWithAggregatesFilter<"ReferralSetting"> | string
    status?: StringWithAggregatesFilter<"ReferralSetting"> | string
    friendReward?: StringNullableWithAggregatesFilter<"ReferralSetting"> | string | null
    referrerReward?: StringNullableWithAggregatesFilter<"ReferralSetting"> | string | null
    accountStatus?: StringWithAggregatesFilter<"ReferralSetting"> | string
    shareFacebook?: BoolWithAggregatesFilter<"ReferralSetting"> | boolean
    shareTwitter?: BoolWithAggregatesFilter<"ReferralSetting"> | boolean
    shareEmail?: BoolWithAggregatesFilter<"ReferralSetting"> | boolean
    emailSubject?: StringNullableWithAggregatesFilter<"ReferralSetting"> | string | null
    shareMessage?: StringNullableWithAggregatesFilter<"ReferralSetting"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"ReferralSetting"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"ReferralSetting"> | Date | string
  }

  export type TranslationWhereInput = {
    AND?: TranslationWhereInput | TranslationWhereInput[]
    OR?: TranslationWhereInput[]
    NOT?: TranslationWhereInput | TranslationWhereInput[]
    id?: IntFilter<"Translation"> | number
    shop?: StringFilter<"Translation"> | string
    locale?: StringFilter<"Translation"> | string
    key?: StringFilter<"Translation"> | string
    value?: StringFilter<"Translation"> | string
    createdAt?: DateTimeFilter<"Translation"> | Date | string
    updatedAt?: DateTimeFilter<"Translation"> | Date | string
  }

  export type TranslationOrderByWithRelationInput = {
    id?: SortOrder
    shop?: SortOrder
    locale?: SortOrder
    key?: SortOrder
    value?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TranslationWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    shop_locale_key?: TranslationShopLocaleKeyCompoundUniqueInput
    AND?: TranslationWhereInput | TranslationWhereInput[]
    OR?: TranslationWhereInput[]
    NOT?: TranslationWhereInput | TranslationWhereInput[]
    shop?: StringFilter<"Translation"> | string
    locale?: StringFilter<"Translation"> | string
    key?: StringFilter<"Translation"> | string
    value?: StringFilter<"Translation"> | string
    createdAt?: DateTimeFilter<"Translation"> | Date | string
    updatedAt?: DateTimeFilter<"Translation"> | Date | string
  }, "id" | "shop_locale_key">

  export type TranslationOrderByWithAggregationInput = {
    id?: SortOrder
    shop?: SortOrder
    locale?: SortOrder
    key?: SortOrder
    value?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: TranslationCountOrderByAggregateInput
    _avg?: TranslationAvgOrderByAggregateInput
    _max?: TranslationMaxOrderByAggregateInput
    _min?: TranslationMinOrderByAggregateInput
    _sum?: TranslationSumOrderByAggregateInput
  }

  export type TranslationScalarWhereWithAggregatesInput = {
    AND?: TranslationScalarWhereWithAggregatesInput | TranslationScalarWhereWithAggregatesInput[]
    OR?: TranslationScalarWhereWithAggregatesInput[]
    NOT?: TranslationScalarWhereWithAggregatesInput | TranslationScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Translation"> | number
    shop?: StringWithAggregatesFilter<"Translation"> | string
    locale?: StringWithAggregatesFilter<"Translation"> | string
    key?: StringWithAggregatesFilter<"Translation"> | string
    value?: StringWithAggregatesFilter<"Translation"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Translation"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Translation"> | Date | string
  }

  export type CartLoyaltyWhereInput = {
    AND?: CartLoyaltyWhereInput | CartLoyaltyWhereInput[]
    OR?: CartLoyaltyWhereInput[]
    NOT?: CartLoyaltyWhereInput | CartLoyaltyWhereInput[]
    id?: StringFilter<"CartLoyalty"> | string
    shop?: StringFilter<"CartLoyalty"> | string
    storefrontToken?: StringNullableFilter<"CartLoyalty"> | string | null
    enabled?: BoolFilter<"CartLoyalty"> | boolean
    earnRate?: DecimalFilter<"CartLoyalty"> | Decimal | DecimalJsLike | number | string
    minOrderAmount?: DecimalFilter<"CartLoyalty"> | Decimal | DecimalJsLike | number | string
    maxEarnPoints?: IntFilter<"CartLoyalty"> | number
    redeemRate?: DecimalFilter<"CartLoyalty"> | Decimal | DecimalJsLike | number | string
    minRedeemPoints?: IntFilter<"CartLoyalty"> | number
    maxRedeemPoints?: IntFilter<"CartLoyalty"> | number
    showInCart?: BoolFilter<"CartLoyalty"> | boolean
    showInDrawer?: BoolFilter<"CartLoyalty"> | boolean
    position?: StringFilter<"CartLoyalty"> | string
    primaryColor?: StringFilter<"CartLoyalty"> | string
    secondaryColor?: StringFilter<"CartLoyalty"> | string
    borderRadius?: IntFilter<"CartLoyalty"> | number
    customCss?: StringNullableFilter<"CartLoyalty"> | string | null
    autoApply?: BoolFilter<"CartLoyalty"> | boolean
    showIcon?: BoolFilter<"CartLoyalty"> | boolean
    iconStyle?: StringFilter<"CartLoyalty"> | string
    earnMessage?: StringFilter<"CartLoyalty"> | string
    redeemMessage?: StringFilter<"CartLoyalty"> | string
    successMessage?: StringFilter<"CartLoyalty"> | string
    excludeProducts?: StringNullableFilter<"CartLoyalty"> | string | null
    excludeCollections?: StringNullableFilter<"CartLoyalty"> | string | null
    createdAt?: DateTimeFilter<"CartLoyalty"> | Date | string
    updatedAt?: DateTimeFilter<"CartLoyalty"> | Date | string
  }

  export type CartLoyaltyOrderByWithRelationInput = {
    id?: SortOrder
    shop?: SortOrder
    storefrontToken?: SortOrderInput | SortOrder
    enabled?: SortOrder
    earnRate?: SortOrder
    minOrderAmount?: SortOrder
    maxEarnPoints?: SortOrder
    redeemRate?: SortOrder
    minRedeemPoints?: SortOrder
    maxRedeemPoints?: SortOrder
    showInCart?: SortOrder
    showInDrawer?: SortOrder
    position?: SortOrder
    primaryColor?: SortOrder
    secondaryColor?: SortOrder
    borderRadius?: SortOrder
    customCss?: SortOrderInput | SortOrder
    autoApply?: SortOrder
    showIcon?: SortOrder
    iconStyle?: SortOrder
    earnMessage?: SortOrder
    redeemMessage?: SortOrder
    successMessage?: SortOrder
    excludeProducts?: SortOrderInput | SortOrder
    excludeCollections?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CartLoyaltyWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    shop?: string
    AND?: CartLoyaltyWhereInput | CartLoyaltyWhereInput[]
    OR?: CartLoyaltyWhereInput[]
    NOT?: CartLoyaltyWhereInput | CartLoyaltyWhereInput[]
    storefrontToken?: StringNullableFilter<"CartLoyalty"> | string | null
    enabled?: BoolFilter<"CartLoyalty"> | boolean
    earnRate?: DecimalFilter<"CartLoyalty"> | Decimal | DecimalJsLike | number | string
    minOrderAmount?: DecimalFilter<"CartLoyalty"> | Decimal | DecimalJsLike | number | string
    maxEarnPoints?: IntFilter<"CartLoyalty"> | number
    redeemRate?: DecimalFilter<"CartLoyalty"> | Decimal | DecimalJsLike | number | string
    minRedeemPoints?: IntFilter<"CartLoyalty"> | number
    maxRedeemPoints?: IntFilter<"CartLoyalty"> | number
    showInCart?: BoolFilter<"CartLoyalty"> | boolean
    showInDrawer?: BoolFilter<"CartLoyalty"> | boolean
    position?: StringFilter<"CartLoyalty"> | string
    primaryColor?: StringFilter<"CartLoyalty"> | string
    secondaryColor?: StringFilter<"CartLoyalty"> | string
    borderRadius?: IntFilter<"CartLoyalty"> | number
    customCss?: StringNullableFilter<"CartLoyalty"> | string | null
    autoApply?: BoolFilter<"CartLoyalty"> | boolean
    showIcon?: BoolFilter<"CartLoyalty"> | boolean
    iconStyle?: StringFilter<"CartLoyalty"> | string
    earnMessage?: StringFilter<"CartLoyalty"> | string
    redeemMessage?: StringFilter<"CartLoyalty"> | string
    successMessage?: StringFilter<"CartLoyalty"> | string
    excludeProducts?: StringNullableFilter<"CartLoyalty"> | string | null
    excludeCollections?: StringNullableFilter<"CartLoyalty"> | string | null
    createdAt?: DateTimeFilter<"CartLoyalty"> | Date | string
    updatedAt?: DateTimeFilter<"CartLoyalty"> | Date | string
  }, "id" | "shop">

  export type CartLoyaltyOrderByWithAggregationInput = {
    id?: SortOrder
    shop?: SortOrder
    storefrontToken?: SortOrderInput | SortOrder
    enabled?: SortOrder
    earnRate?: SortOrder
    minOrderAmount?: SortOrder
    maxEarnPoints?: SortOrder
    redeemRate?: SortOrder
    minRedeemPoints?: SortOrder
    maxRedeemPoints?: SortOrder
    showInCart?: SortOrder
    showInDrawer?: SortOrder
    position?: SortOrder
    primaryColor?: SortOrder
    secondaryColor?: SortOrder
    borderRadius?: SortOrder
    customCss?: SortOrderInput | SortOrder
    autoApply?: SortOrder
    showIcon?: SortOrder
    iconStyle?: SortOrder
    earnMessage?: SortOrder
    redeemMessage?: SortOrder
    successMessage?: SortOrder
    excludeProducts?: SortOrderInput | SortOrder
    excludeCollections?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: CartLoyaltyCountOrderByAggregateInput
    _avg?: CartLoyaltyAvgOrderByAggregateInput
    _max?: CartLoyaltyMaxOrderByAggregateInput
    _min?: CartLoyaltyMinOrderByAggregateInput
    _sum?: CartLoyaltySumOrderByAggregateInput
  }

  export type CartLoyaltyScalarWhereWithAggregatesInput = {
    AND?: CartLoyaltyScalarWhereWithAggregatesInput | CartLoyaltyScalarWhereWithAggregatesInput[]
    OR?: CartLoyaltyScalarWhereWithAggregatesInput[]
    NOT?: CartLoyaltyScalarWhereWithAggregatesInput | CartLoyaltyScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"CartLoyalty"> | string
    shop?: StringWithAggregatesFilter<"CartLoyalty"> | string
    storefrontToken?: StringNullableWithAggregatesFilter<"CartLoyalty"> | string | null
    enabled?: BoolWithAggregatesFilter<"CartLoyalty"> | boolean
    earnRate?: DecimalWithAggregatesFilter<"CartLoyalty"> | Decimal | DecimalJsLike | number | string
    minOrderAmount?: DecimalWithAggregatesFilter<"CartLoyalty"> | Decimal | DecimalJsLike | number | string
    maxEarnPoints?: IntWithAggregatesFilter<"CartLoyalty"> | number
    redeemRate?: DecimalWithAggregatesFilter<"CartLoyalty"> | Decimal | DecimalJsLike | number | string
    minRedeemPoints?: IntWithAggregatesFilter<"CartLoyalty"> | number
    maxRedeemPoints?: IntWithAggregatesFilter<"CartLoyalty"> | number
    showInCart?: BoolWithAggregatesFilter<"CartLoyalty"> | boolean
    showInDrawer?: BoolWithAggregatesFilter<"CartLoyalty"> | boolean
    position?: StringWithAggregatesFilter<"CartLoyalty"> | string
    primaryColor?: StringWithAggregatesFilter<"CartLoyalty"> | string
    secondaryColor?: StringWithAggregatesFilter<"CartLoyalty"> | string
    borderRadius?: IntWithAggregatesFilter<"CartLoyalty"> | number
    customCss?: StringNullableWithAggregatesFilter<"CartLoyalty"> | string | null
    autoApply?: BoolWithAggregatesFilter<"CartLoyalty"> | boolean
    showIcon?: BoolWithAggregatesFilter<"CartLoyalty"> | boolean
    iconStyle?: StringWithAggregatesFilter<"CartLoyalty"> | string
    earnMessage?: StringWithAggregatesFilter<"CartLoyalty"> | string
    redeemMessage?: StringWithAggregatesFilter<"CartLoyalty"> | string
    successMessage?: StringWithAggregatesFilter<"CartLoyalty"> | string
    excludeProducts?: StringNullableWithAggregatesFilter<"CartLoyalty"> | string | null
    excludeCollections?: StringNullableWithAggregatesFilter<"CartLoyalty"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"CartLoyalty"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"CartLoyalty"> | Date | string
  }

  export type SessionCreateInput = {
    id: string
    shop: string
    state: string
    isOnline?: boolean
    scope?: string | null
    expires?: Date | string | null
    accessToken: string
    userId?: bigint | number | null
    firstName?: string | null
    lastName?: string | null
    email?: string | null
    accountOwner?: boolean
    locale?: string | null
    collaborator?: boolean | null
    emailVerified?: boolean | null
    refreshToken?: string | null
    refreshTokenExpires?: Date | string | null
  }

  export type SessionUncheckedCreateInput = {
    id: string
    shop: string
    state: string
    isOnline?: boolean
    scope?: string | null
    expires?: Date | string | null
    accessToken: string
    userId?: bigint | number | null
    firstName?: string | null
    lastName?: string | null
    email?: string | null
    accountOwner?: boolean
    locale?: string | null
    collaborator?: boolean | null
    emailVerified?: boolean | null
    refreshToken?: string | null
    refreshTokenExpires?: Date | string | null
  }

  export type SessionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    shop?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    isOnline?: BoolFieldUpdateOperationsInput | boolean
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    expires?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accessToken?: StringFieldUpdateOperationsInput | string
    userId?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    accountOwner?: BoolFieldUpdateOperationsInput | boolean
    locale?: NullableStringFieldUpdateOperationsInput | string | null
    collaborator?: NullableBoolFieldUpdateOperationsInput | boolean | null
    emailVerified?: NullableBoolFieldUpdateOperationsInput | boolean | null
    refreshToken?: NullableStringFieldUpdateOperationsInput | string | null
    refreshTokenExpires?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type SessionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    shop?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    isOnline?: BoolFieldUpdateOperationsInput | boolean
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    expires?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accessToken?: StringFieldUpdateOperationsInput | string
    userId?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    accountOwner?: BoolFieldUpdateOperationsInput | boolean
    locale?: NullableStringFieldUpdateOperationsInput | string | null
    collaborator?: NullableBoolFieldUpdateOperationsInput | boolean | null
    emailVerified?: NullableBoolFieldUpdateOperationsInput | boolean | null
    refreshToken?: NullableStringFieldUpdateOperationsInput | string | null
    refreshTokenExpires?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type SessionCreateManyInput = {
    id: string
    shop: string
    state: string
    isOnline?: boolean
    scope?: string | null
    expires?: Date | string | null
    accessToken: string
    userId?: bigint | number | null
    firstName?: string | null
    lastName?: string | null
    email?: string | null
    accountOwner?: boolean
    locale?: string | null
    collaborator?: boolean | null
    emailVerified?: boolean | null
    refreshToken?: string | null
    refreshTokenExpires?: Date | string | null
  }

  export type SessionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    shop?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    isOnline?: BoolFieldUpdateOperationsInput | boolean
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    expires?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accessToken?: StringFieldUpdateOperationsInput | string
    userId?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    accountOwner?: BoolFieldUpdateOperationsInput | boolean
    locale?: NullableStringFieldUpdateOperationsInput | string | null
    collaborator?: NullableBoolFieldUpdateOperationsInput | boolean | null
    emailVerified?: NullableBoolFieldUpdateOperationsInput | boolean | null
    refreshToken?: NullableStringFieldUpdateOperationsInput | string | null
    refreshTokenExpires?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type SessionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    shop?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    isOnline?: BoolFieldUpdateOperationsInput | boolean
    scope?: NullableStringFieldUpdateOperationsInput | string | null
    expires?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accessToken?: StringFieldUpdateOperationsInput | string
    userId?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    accountOwner?: BoolFieldUpdateOperationsInput | boolean
    locale?: NullableStringFieldUpdateOperationsInput | string | null
    collaborator?: NullableBoolFieldUpdateOperationsInput | boolean | null
    emailVerified?: NullableBoolFieldUpdateOperationsInput | boolean | null
    refreshToken?: NullableStringFieldUpdateOperationsInput | string | null
    refreshTokenExpires?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type SettingsCreateInput = {
    shop: string
    appEmbed?: boolean
    redeemInCart?: boolean
    dedicatedPage?: boolean
    customerAccounts?: boolean
    thankYouPage?: boolean
    productPage?: boolean
    checkout?: boolean
    upsellInCart?: boolean
  }

  export type SettingsUncheckedCreateInput = {
    id?: number
    shop: string
    appEmbed?: boolean
    redeemInCart?: boolean
    dedicatedPage?: boolean
    customerAccounts?: boolean
    thankYouPage?: boolean
    productPage?: boolean
    checkout?: boolean
    upsellInCart?: boolean
  }

  export type SettingsUpdateInput = {
    shop?: StringFieldUpdateOperationsInput | string
    appEmbed?: BoolFieldUpdateOperationsInput | boolean
    redeemInCart?: BoolFieldUpdateOperationsInput | boolean
    dedicatedPage?: BoolFieldUpdateOperationsInput | boolean
    customerAccounts?: BoolFieldUpdateOperationsInput | boolean
    thankYouPage?: BoolFieldUpdateOperationsInput | boolean
    productPage?: BoolFieldUpdateOperationsInput | boolean
    checkout?: BoolFieldUpdateOperationsInput | boolean
    upsellInCart?: BoolFieldUpdateOperationsInput | boolean
  }

  export type SettingsUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    shop?: StringFieldUpdateOperationsInput | string
    appEmbed?: BoolFieldUpdateOperationsInput | boolean
    redeemInCart?: BoolFieldUpdateOperationsInput | boolean
    dedicatedPage?: BoolFieldUpdateOperationsInput | boolean
    customerAccounts?: BoolFieldUpdateOperationsInput | boolean
    thankYouPage?: BoolFieldUpdateOperationsInput | boolean
    productPage?: BoolFieldUpdateOperationsInput | boolean
    checkout?: BoolFieldUpdateOperationsInput | boolean
    upsellInCart?: BoolFieldUpdateOperationsInput | boolean
  }

  export type SettingsCreateManyInput = {
    id?: number
    shop: string
    appEmbed?: boolean
    redeemInCart?: boolean
    dedicatedPage?: boolean
    customerAccounts?: boolean
    thankYouPage?: boolean
    productPage?: boolean
    checkout?: boolean
    upsellInCart?: boolean
  }

  export type SettingsUpdateManyMutationInput = {
    shop?: StringFieldUpdateOperationsInput | string
    appEmbed?: BoolFieldUpdateOperationsInput | boolean
    redeemInCart?: BoolFieldUpdateOperationsInput | boolean
    dedicatedPage?: BoolFieldUpdateOperationsInput | boolean
    customerAccounts?: BoolFieldUpdateOperationsInput | boolean
    thankYouPage?: BoolFieldUpdateOperationsInput | boolean
    productPage?: BoolFieldUpdateOperationsInput | boolean
    checkout?: BoolFieldUpdateOperationsInput | boolean
    upsellInCart?: BoolFieldUpdateOperationsInput | boolean
  }

  export type SettingsUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    shop?: StringFieldUpdateOperationsInput | string
    appEmbed?: BoolFieldUpdateOperationsInput | boolean
    redeemInCart?: BoolFieldUpdateOperationsInput | boolean
    dedicatedPage?: BoolFieldUpdateOperationsInput | boolean
    customerAccounts?: BoolFieldUpdateOperationsInput | boolean
    thankYouPage?: BoolFieldUpdateOperationsInput | boolean
    productPage?: BoolFieldUpdateOperationsInput | boolean
    checkout?: BoolFieldUpdateOperationsInput | boolean
    upsellInCart?: BoolFieldUpdateOperationsInput | boolean
  }

  export type ProgramCreateInput = {
    shop: string
    type: string
    status: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProgramUncheckedCreateInput = {
    id?: number
    shop: string
    type: string
    status: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProgramUpdateInput = {
    shop?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProgramUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    shop?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProgramCreateManyInput = {
    id?: number
    shop: string
    type: string
    status: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProgramUpdateManyMutationInput = {
    shop?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProgramUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    shop?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CustomerCreateInput = {
    id: string
    firstName?: string | null
    lastName?: string | null
    email?: string | null
    shop: string
    points?: number
    lifetimePoints?: number
    tier?: string
    joinedAt?: Date | string
    updatedAt?: Date | string
    ordersCount?: number
    totalSpent?: Decimal | DecimalJsLike | number | string
    birthday?: string | null
    transactions?: PointTransactionCreateNestedManyWithoutCustomerInput
  }

  export type CustomerUncheckedCreateInput = {
    id: string
    firstName?: string | null
    lastName?: string | null
    email?: string | null
    shop: string
    points?: number
    lifetimePoints?: number
    tier?: string
    joinedAt?: Date | string
    updatedAt?: Date | string
    ordersCount?: number
    totalSpent?: Decimal | DecimalJsLike | number | string
    birthday?: string | null
    transactions?: PointTransactionUncheckedCreateNestedManyWithoutCustomerInput
  }

  export type CustomerUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    shop?: StringFieldUpdateOperationsInput | string
    points?: IntFieldUpdateOperationsInput | number
    lifetimePoints?: IntFieldUpdateOperationsInput | number
    tier?: StringFieldUpdateOperationsInput | string
    joinedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ordersCount?: IntFieldUpdateOperationsInput | number
    totalSpent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    birthday?: NullableStringFieldUpdateOperationsInput | string | null
    transactions?: PointTransactionUpdateManyWithoutCustomerNestedInput
  }

  export type CustomerUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    shop?: StringFieldUpdateOperationsInput | string
    points?: IntFieldUpdateOperationsInput | number
    lifetimePoints?: IntFieldUpdateOperationsInput | number
    tier?: StringFieldUpdateOperationsInput | string
    joinedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ordersCount?: IntFieldUpdateOperationsInput | number
    totalSpent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    birthday?: NullableStringFieldUpdateOperationsInput | string | null
    transactions?: PointTransactionUncheckedUpdateManyWithoutCustomerNestedInput
  }

  export type CustomerCreateManyInput = {
    id: string
    firstName?: string | null
    lastName?: string | null
    email?: string | null
    shop: string
    points?: number
    lifetimePoints?: number
    tier?: string
    joinedAt?: Date | string
    updatedAt?: Date | string
    ordersCount?: number
    totalSpent?: Decimal | DecimalJsLike | number | string
    birthday?: string | null
  }

  export type CustomerUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    shop?: StringFieldUpdateOperationsInput | string
    points?: IntFieldUpdateOperationsInput | number
    lifetimePoints?: IntFieldUpdateOperationsInput | number
    tier?: StringFieldUpdateOperationsInput | string
    joinedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ordersCount?: IntFieldUpdateOperationsInput | number
    totalSpent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    birthday?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CustomerUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    shop?: StringFieldUpdateOperationsInput | string
    points?: IntFieldUpdateOperationsInput | number
    lifetimePoints?: IntFieldUpdateOperationsInput | number
    tier?: StringFieldUpdateOperationsInput | string
    joinedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ordersCount?: IntFieldUpdateOperationsInput | number
    totalSpent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    birthday?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type PointTransactionCreateInput = {
    shop: string
    amount: number
    type: string
    description?: string | null
    createdAt?: Date | string
    expiresAt?: Date | string | null
    customer: CustomerCreateNestedOneWithoutTransactionsInput
  }

  export type PointTransactionUncheckedCreateInput = {
    id?: number
    customerId: string
    shop: string
    amount: number
    type: string
    description?: string | null
    createdAt?: Date | string
    expiresAt?: Date | string | null
  }

  export type PointTransactionUpdateInput = {
    shop?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    customer?: CustomerUpdateOneRequiredWithoutTransactionsNestedInput
  }

  export type PointTransactionUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    customerId?: StringFieldUpdateOperationsInput | string
    shop?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type PointTransactionCreateManyInput = {
    id?: number
    customerId: string
    shop: string
    amount: number
    type: string
    description?: string | null
    createdAt?: Date | string
    expiresAt?: Date | string | null
  }

  export type PointTransactionUpdateManyMutationInput = {
    shop?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type PointTransactionUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    customerId?: StringFieldUpdateOperationsInput | string
    shop?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ProgramSettingCreateInput = {
    shop: string
    pointsName?: string
    discountCodePrefix?: string
    pointExpiry?: string
    pointExpiryMonths?: number | null
    excludeShipping?: boolean
    excludeTaxes?: boolean
    deductPoints?: string
    excludedTags?: string | null
    maxPointsPerCustomer?: number | null
    waysToEarn?: string | null
    waysToRedeem?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProgramSettingUncheckedCreateInput = {
    id?: number
    shop: string
    pointsName?: string
    discountCodePrefix?: string
    pointExpiry?: string
    pointExpiryMonths?: number | null
    excludeShipping?: boolean
    excludeTaxes?: boolean
    deductPoints?: string
    excludedTags?: string | null
    maxPointsPerCustomer?: number | null
    waysToEarn?: string | null
    waysToRedeem?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProgramSettingUpdateInput = {
    shop?: StringFieldUpdateOperationsInput | string
    pointsName?: StringFieldUpdateOperationsInput | string
    discountCodePrefix?: StringFieldUpdateOperationsInput | string
    pointExpiry?: StringFieldUpdateOperationsInput | string
    pointExpiryMonths?: NullableIntFieldUpdateOperationsInput | number | null
    excludeShipping?: BoolFieldUpdateOperationsInput | boolean
    excludeTaxes?: BoolFieldUpdateOperationsInput | boolean
    deductPoints?: StringFieldUpdateOperationsInput | string
    excludedTags?: NullableStringFieldUpdateOperationsInput | string | null
    maxPointsPerCustomer?: NullableIntFieldUpdateOperationsInput | number | null
    waysToEarn?: NullableStringFieldUpdateOperationsInput | string | null
    waysToRedeem?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProgramSettingUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    shop?: StringFieldUpdateOperationsInput | string
    pointsName?: StringFieldUpdateOperationsInput | string
    discountCodePrefix?: StringFieldUpdateOperationsInput | string
    pointExpiry?: StringFieldUpdateOperationsInput | string
    pointExpiryMonths?: NullableIntFieldUpdateOperationsInput | number | null
    excludeShipping?: BoolFieldUpdateOperationsInput | boolean
    excludeTaxes?: BoolFieldUpdateOperationsInput | boolean
    deductPoints?: StringFieldUpdateOperationsInput | string
    excludedTags?: NullableStringFieldUpdateOperationsInput | string | null
    maxPointsPerCustomer?: NullableIntFieldUpdateOperationsInput | number | null
    waysToEarn?: NullableStringFieldUpdateOperationsInput | string | null
    waysToRedeem?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProgramSettingCreateManyInput = {
    id?: number
    shop: string
    pointsName?: string
    discountCodePrefix?: string
    pointExpiry?: string
    pointExpiryMonths?: number | null
    excludeShipping?: boolean
    excludeTaxes?: boolean
    deductPoints?: string
    excludedTags?: string | null
    maxPointsPerCustomer?: number | null
    waysToEarn?: string | null
    waysToRedeem?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProgramSettingUpdateManyMutationInput = {
    shop?: StringFieldUpdateOperationsInput | string
    pointsName?: StringFieldUpdateOperationsInput | string
    discountCodePrefix?: StringFieldUpdateOperationsInput | string
    pointExpiry?: StringFieldUpdateOperationsInput | string
    pointExpiryMonths?: NullableIntFieldUpdateOperationsInput | number | null
    excludeShipping?: BoolFieldUpdateOperationsInput | boolean
    excludeTaxes?: BoolFieldUpdateOperationsInput | boolean
    deductPoints?: StringFieldUpdateOperationsInput | string
    excludedTags?: NullableStringFieldUpdateOperationsInput | string | null
    maxPointsPerCustomer?: NullableIntFieldUpdateOperationsInput | number | null
    waysToEarn?: NullableStringFieldUpdateOperationsInput | string | null
    waysToRedeem?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProgramSettingUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    shop?: StringFieldUpdateOperationsInput | string
    pointsName?: StringFieldUpdateOperationsInput | string
    discountCodePrefix?: StringFieldUpdateOperationsInput | string
    pointExpiry?: StringFieldUpdateOperationsInput | string
    pointExpiryMonths?: NullableIntFieldUpdateOperationsInput | number | null
    excludeShipping?: BoolFieldUpdateOperationsInput | boolean
    excludeTaxes?: BoolFieldUpdateOperationsInput | boolean
    deductPoints?: StringFieldUpdateOperationsInput | string
    excludedTags?: NullableStringFieldUpdateOperationsInput | string | null
    maxPointsPerCustomer?: NullableIntFieldUpdateOperationsInput | number | null
    waysToEarn?: NullableStringFieldUpdateOperationsInput | string | null
    waysToRedeem?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VipTierCreateInput = {
    id?: string
    shop: string
    name: string
    description?: string | null
    entryPoints: number
    icon?: string | null
    defaultIcon?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    benefits?: VipBenefitCreateNestedManyWithoutTierInput
  }

  export type VipTierUncheckedCreateInput = {
    id?: string
    shop: string
    name: string
    description?: string | null
    entryPoints: number
    icon?: string | null
    defaultIcon?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    benefits?: VipBenefitUncheckedCreateNestedManyWithoutTierInput
  }

  export type VipTierUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    shop?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    entryPoints?: IntFieldUpdateOperationsInput | number
    icon?: NullableStringFieldUpdateOperationsInput | string | null
    defaultIcon?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    benefits?: VipBenefitUpdateManyWithoutTierNestedInput
  }

  export type VipTierUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    shop?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    entryPoints?: IntFieldUpdateOperationsInput | number
    icon?: NullableStringFieldUpdateOperationsInput | string | null
    defaultIcon?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    benefits?: VipBenefitUncheckedUpdateManyWithoutTierNestedInput
  }

  export type VipTierCreateManyInput = {
    id?: string
    shop: string
    name: string
    description?: string | null
    entryPoints: number
    icon?: string | null
    defaultIcon?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type VipTierUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    shop?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    entryPoints?: IntFieldUpdateOperationsInput | number
    icon?: NullableStringFieldUpdateOperationsInput | string | null
    defaultIcon?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VipTierUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    shop?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    entryPoints?: IntFieldUpdateOperationsInput | number
    icon?: NullableStringFieldUpdateOperationsInput | string | null
    defaultIcon?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VipBenefitCreateInput = {
    id?: string
    type: string
    value?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    tier: VipTierCreateNestedOneWithoutBenefitsInput
  }

  export type VipBenefitUncheckedCreateInput = {
    id?: string
    tierId: string
    type: string
    value?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type VipBenefitUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    value?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tier?: VipTierUpdateOneRequiredWithoutBenefitsNestedInput
  }

  export type VipBenefitUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tierId?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    value?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VipBenefitCreateManyInput = {
    id?: string
    tierId: string
    type: string
    value?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type VipBenefitUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    value?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VipBenefitUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tierId?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    value?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReferralSettingCreateInput = {
    shop: string
    status?: string
    friendReward?: string | null
    referrerReward?: string | null
    accountStatus?: string
    shareFacebook?: boolean
    shareTwitter?: boolean
    shareEmail?: boolean
    emailSubject?: string | null
    shareMessage?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ReferralSettingUncheckedCreateInput = {
    id?: number
    shop: string
    status?: string
    friendReward?: string | null
    referrerReward?: string | null
    accountStatus?: string
    shareFacebook?: boolean
    shareTwitter?: boolean
    shareEmail?: boolean
    emailSubject?: string | null
    shareMessage?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ReferralSettingUpdateInput = {
    shop?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    friendReward?: NullableStringFieldUpdateOperationsInput | string | null
    referrerReward?: NullableStringFieldUpdateOperationsInput | string | null
    accountStatus?: StringFieldUpdateOperationsInput | string
    shareFacebook?: BoolFieldUpdateOperationsInput | boolean
    shareTwitter?: BoolFieldUpdateOperationsInput | boolean
    shareEmail?: BoolFieldUpdateOperationsInput | boolean
    emailSubject?: NullableStringFieldUpdateOperationsInput | string | null
    shareMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReferralSettingUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    shop?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    friendReward?: NullableStringFieldUpdateOperationsInput | string | null
    referrerReward?: NullableStringFieldUpdateOperationsInput | string | null
    accountStatus?: StringFieldUpdateOperationsInput | string
    shareFacebook?: BoolFieldUpdateOperationsInput | boolean
    shareTwitter?: BoolFieldUpdateOperationsInput | boolean
    shareEmail?: BoolFieldUpdateOperationsInput | boolean
    emailSubject?: NullableStringFieldUpdateOperationsInput | string | null
    shareMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReferralSettingCreateManyInput = {
    id?: number
    shop: string
    status?: string
    friendReward?: string | null
    referrerReward?: string | null
    accountStatus?: string
    shareFacebook?: boolean
    shareTwitter?: boolean
    shareEmail?: boolean
    emailSubject?: string | null
    shareMessage?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ReferralSettingUpdateManyMutationInput = {
    shop?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    friendReward?: NullableStringFieldUpdateOperationsInput | string | null
    referrerReward?: NullableStringFieldUpdateOperationsInput | string | null
    accountStatus?: StringFieldUpdateOperationsInput | string
    shareFacebook?: BoolFieldUpdateOperationsInput | boolean
    shareTwitter?: BoolFieldUpdateOperationsInput | boolean
    shareEmail?: BoolFieldUpdateOperationsInput | boolean
    emailSubject?: NullableStringFieldUpdateOperationsInput | string | null
    shareMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ReferralSettingUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    shop?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    friendReward?: NullableStringFieldUpdateOperationsInput | string | null
    referrerReward?: NullableStringFieldUpdateOperationsInput | string | null
    accountStatus?: StringFieldUpdateOperationsInput | string
    shareFacebook?: BoolFieldUpdateOperationsInput | boolean
    shareTwitter?: BoolFieldUpdateOperationsInput | boolean
    shareEmail?: BoolFieldUpdateOperationsInput | boolean
    emailSubject?: NullableStringFieldUpdateOperationsInput | string | null
    shareMessage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TranslationCreateInput = {
    shop: string
    locale: string
    key: string
    value: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TranslationUncheckedCreateInput = {
    id?: number
    shop: string
    locale: string
    key: string
    value: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TranslationUpdateInput = {
    shop?: StringFieldUpdateOperationsInput | string
    locale?: StringFieldUpdateOperationsInput | string
    key?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TranslationUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    shop?: StringFieldUpdateOperationsInput | string
    locale?: StringFieldUpdateOperationsInput | string
    key?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TranslationCreateManyInput = {
    id?: number
    shop: string
    locale: string
    key: string
    value: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TranslationUpdateManyMutationInput = {
    shop?: StringFieldUpdateOperationsInput | string
    locale?: StringFieldUpdateOperationsInput | string
    key?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TranslationUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    shop?: StringFieldUpdateOperationsInput | string
    locale?: StringFieldUpdateOperationsInput | string
    key?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CartLoyaltyCreateInput = {
    id?: string
    shop: string
    storefrontToken?: string | null
    enabled?: boolean
    earnRate?: Decimal | DecimalJsLike | number | string
    minOrderAmount?: Decimal | DecimalJsLike | number | string
    maxEarnPoints?: number
    redeemRate?: Decimal | DecimalJsLike | number | string
    minRedeemPoints?: number
    maxRedeemPoints?: number
    showInCart?: boolean
    showInDrawer?: boolean
    position?: string
    primaryColor?: string
    secondaryColor?: string
    borderRadius?: number
    customCss?: string | null
    autoApply?: boolean
    showIcon?: boolean
    iconStyle?: string
    earnMessage?: string
    redeemMessage?: string
    successMessage?: string
    excludeProducts?: string | null
    excludeCollections?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CartLoyaltyUncheckedCreateInput = {
    id?: string
    shop: string
    storefrontToken?: string | null
    enabled?: boolean
    earnRate?: Decimal | DecimalJsLike | number | string
    minOrderAmount?: Decimal | DecimalJsLike | number | string
    maxEarnPoints?: number
    redeemRate?: Decimal | DecimalJsLike | number | string
    minRedeemPoints?: number
    maxRedeemPoints?: number
    showInCart?: boolean
    showInDrawer?: boolean
    position?: string
    primaryColor?: string
    secondaryColor?: string
    borderRadius?: number
    customCss?: string | null
    autoApply?: boolean
    showIcon?: boolean
    iconStyle?: string
    earnMessage?: string
    redeemMessage?: string
    successMessage?: string
    excludeProducts?: string | null
    excludeCollections?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CartLoyaltyUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    shop?: StringFieldUpdateOperationsInput | string
    storefrontToken?: NullableStringFieldUpdateOperationsInput | string | null
    enabled?: BoolFieldUpdateOperationsInput | boolean
    earnRate?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    minOrderAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    maxEarnPoints?: IntFieldUpdateOperationsInput | number
    redeemRate?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    minRedeemPoints?: IntFieldUpdateOperationsInput | number
    maxRedeemPoints?: IntFieldUpdateOperationsInput | number
    showInCart?: BoolFieldUpdateOperationsInput | boolean
    showInDrawer?: BoolFieldUpdateOperationsInput | boolean
    position?: StringFieldUpdateOperationsInput | string
    primaryColor?: StringFieldUpdateOperationsInput | string
    secondaryColor?: StringFieldUpdateOperationsInput | string
    borderRadius?: IntFieldUpdateOperationsInput | number
    customCss?: NullableStringFieldUpdateOperationsInput | string | null
    autoApply?: BoolFieldUpdateOperationsInput | boolean
    showIcon?: BoolFieldUpdateOperationsInput | boolean
    iconStyle?: StringFieldUpdateOperationsInput | string
    earnMessage?: StringFieldUpdateOperationsInput | string
    redeemMessage?: StringFieldUpdateOperationsInput | string
    successMessage?: StringFieldUpdateOperationsInput | string
    excludeProducts?: NullableStringFieldUpdateOperationsInput | string | null
    excludeCollections?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CartLoyaltyUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    shop?: StringFieldUpdateOperationsInput | string
    storefrontToken?: NullableStringFieldUpdateOperationsInput | string | null
    enabled?: BoolFieldUpdateOperationsInput | boolean
    earnRate?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    minOrderAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    maxEarnPoints?: IntFieldUpdateOperationsInput | number
    redeemRate?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    minRedeemPoints?: IntFieldUpdateOperationsInput | number
    maxRedeemPoints?: IntFieldUpdateOperationsInput | number
    showInCart?: BoolFieldUpdateOperationsInput | boolean
    showInDrawer?: BoolFieldUpdateOperationsInput | boolean
    position?: StringFieldUpdateOperationsInput | string
    primaryColor?: StringFieldUpdateOperationsInput | string
    secondaryColor?: StringFieldUpdateOperationsInput | string
    borderRadius?: IntFieldUpdateOperationsInput | number
    customCss?: NullableStringFieldUpdateOperationsInput | string | null
    autoApply?: BoolFieldUpdateOperationsInput | boolean
    showIcon?: BoolFieldUpdateOperationsInput | boolean
    iconStyle?: StringFieldUpdateOperationsInput | string
    earnMessage?: StringFieldUpdateOperationsInput | string
    redeemMessage?: StringFieldUpdateOperationsInput | string
    successMessage?: StringFieldUpdateOperationsInput | string
    excludeProducts?: NullableStringFieldUpdateOperationsInput | string | null
    excludeCollections?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CartLoyaltyCreateManyInput = {
    id?: string
    shop: string
    storefrontToken?: string | null
    enabled?: boolean
    earnRate?: Decimal | DecimalJsLike | number | string
    minOrderAmount?: Decimal | DecimalJsLike | number | string
    maxEarnPoints?: number
    redeemRate?: Decimal | DecimalJsLike | number | string
    minRedeemPoints?: number
    maxRedeemPoints?: number
    showInCart?: boolean
    showInDrawer?: boolean
    position?: string
    primaryColor?: string
    secondaryColor?: string
    borderRadius?: number
    customCss?: string | null
    autoApply?: boolean
    showIcon?: boolean
    iconStyle?: string
    earnMessage?: string
    redeemMessage?: string
    successMessage?: string
    excludeProducts?: string | null
    excludeCollections?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CartLoyaltyUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    shop?: StringFieldUpdateOperationsInput | string
    storefrontToken?: NullableStringFieldUpdateOperationsInput | string | null
    enabled?: BoolFieldUpdateOperationsInput | boolean
    earnRate?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    minOrderAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    maxEarnPoints?: IntFieldUpdateOperationsInput | number
    redeemRate?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    minRedeemPoints?: IntFieldUpdateOperationsInput | number
    maxRedeemPoints?: IntFieldUpdateOperationsInput | number
    showInCart?: BoolFieldUpdateOperationsInput | boolean
    showInDrawer?: BoolFieldUpdateOperationsInput | boolean
    position?: StringFieldUpdateOperationsInput | string
    primaryColor?: StringFieldUpdateOperationsInput | string
    secondaryColor?: StringFieldUpdateOperationsInput | string
    borderRadius?: IntFieldUpdateOperationsInput | number
    customCss?: NullableStringFieldUpdateOperationsInput | string | null
    autoApply?: BoolFieldUpdateOperationsInput | boolean
    showIcon?: BoolFieldUpdateOperationsInput | boolean
    iconStyle?: StringFieldUpdateOperationsInput | string
    earnMessage?: StringFieldUpdateOperationsInput | string
    redeemMessage?: StringFieldUpdateOperationsInput | string
    successMessage?: StringFieldUpdateOperationsInput | string
    excludeProducts?: NullableStringFieldUpdateOperationsInput | string | null
    excludeCollections?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CartLoyaltyUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    shop?: StringFieldUpdateOperationsInput | string
    storefrontToken?: NullableStringFieldUpdateOperationsInput | string | null
    enabled?: BoolFieldUpdateOperationsInput | boolean
    earnRate?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    minOrderAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    maxEarnPoints?: IntFieldUpdateOperationsInput | number
    redeemRate?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    minRedeemPoints?: IntFieldUpdateOperationsInput | number
    maxRedeemPoints?: IntFieldUpdateOperationsInput | number
    showInCart?: BoolFieldUpdateOperationsInput | boolean
    showInDrawer?: BoolFieldUpdateOperationsInput | boolean
    position?: StringFieldUpdateOperationsInput | string
    primaryColor?: StringFieldUpdateOperationsInput | string
    secondaryColor?: StringFieldUpdateOperationsInput | string
    borderRadius?: IntFieldUpdateOperationsInput | number
    customCss?: NullableStringFieldUpdateOperationsInput | string | null
    autoApply?: BoolFieldUpdateOperationsInput | boolean
    showIcon?: BoolFieldUpdateOperationsInput | boolean
    iconStyle?: StringFieldUpdateOperationsInput | string
    earnMessage?: StringFieldUpdateOperationsInput | string
    redeemMessage?: StringFieldUpdateOperationsInput | string
    successMessage?: StringFieldUpdateOperationsInput | string
    excludeProducts?: NullableStringFieldUpdateOperationsInput | string | null
    excludeCollections?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type BigIntNullableFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | null
    notIn?: bigint[] | number[] | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableFilter<$PrismaModel> | bigint | number | null
  }

  export type BoolNullableFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableFilter<$PrismaModel> | boolean | null
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type SessionCountOrderByAggregateInput = {
    id?: SortOrder
    shop?: SortOrder
    state?: SortOrder
    isOnline?: SortOrder
    scope?: SortOrder
    expires?: SortOrder
    accessToken?: SortOrder
    userId?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    email?: SortOrder
    accountOwner?: SortOrder
    locale?: SortOrder
    collaborator?: SortOrder
    emailVerified?: SortOrder
    refreshToken?: SortOrder
    refreshTokenExpires?: SortOrder
  }

  export type SessionAvgOrderByAggregateInput = {
    userId?: SortOrder
  }

  export type SessionMaxOrderByAggregateInput = {
    id?: SortOrder
    shop?: SortOrder
    state?: SortOrder
    isOnline?: SortOrder
    scope?: SortOrder
    expires?: SortOrder
    accessToken?: SortOrder
    userId?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    email?: SortOrder
    accountOwner?: SortOrder
    locale?: SortOrder
    collaborator?: SortOrder
    emailVerified?: SortOrder
    refreshToken?: SortOrder
    refreshTokenExpires?: SortOrder
  }

  export type SessionMinOrderByAggregateInput = {
    id?: SortOrder
    shop?: SortOrder
    state?: SortOrder
    isOnline?: SortOrder
    scope?: SortOrder
    expires?: SortOrder
    accessToken?: SortOrder
    userId?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    email?: SortOrder
    accountOwner?: SortOrder
    locale?: SortOrder
    collaborator?: SortOrder
    emailVerified?: SortOrder
    refreshToken?: SortOrder
    refreshTokenExpires?: SortOrder
  }

  export type SessionSumOrderByAggregateInput = {
    userId?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type BigIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | null
    notIn?: bigint[] | number[] | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableWithAggregatesFilter<$PrismaModel> | bigint | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedBigIntNullableFilter<$PrismaModel>
    _min?: NestedBigIntNullableFilter<$PrismaModel>
    _max?: NestedBigIntNullableFilter<$PrismaModel>
  }

  export type BoolNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableWithAggregatesFilter<$PrismaModel> | boolean | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedBoolNullableFilter<$PrismaModel>
    _max?: NestedBoolNullableFilter<$PrismaModel>
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type SettingsCountOrderByAggregateInput = {
    id?: SortOrder
    shop?: SortOrder
    appEmbed?: SortOrder
    redeemInCart?: SortOrder
    dedicatedPage?: SortOrder
    customerAccounts?: SortOrder
    thankYouPage?: SortOrder
    productPage?: SortOrder
    checkout?: SortOrder
    upsellInCart?: SortOrder
  }

  export type SettingsAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type SettingsMaxOrderByAggregateInput = {
    id?: SortOrder
    shop?: SortOrder
    appEmbed?: SortOrder
    redeemInCart?: SortOrder
    dedicatedPage?: SortOrder
    customerAccounts?: SortOrder
    thankYouPage?: SortOrder
    productPage?: SortOrder
    checkout?: SortOrder
    upsellInCart?: SortOrder
  }

  export type SettingsMinOrderByAggregateInput = {
    id?: SortOrder
    shop?: SortOrder
    appEmbed?: SortOrder
    redeemInCart?: SortOrder
    dedicatedPage?: SortOrder
    customerAccounts?: SortOrder
    thankYouPage?: SortOrder
    productPage?: SortOrder
    checkout?: SortOrder
    upsellInCart?: SortOrder
  }

  export type SettingsSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type ProgramShopTypeCompoundUniqueInput = {
    shop: string
    type: string
  }

  export type ProgramCountOrderByAggregateInput = {
    id?: SortOrder
    shop?: SortOrder
    type?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProgramAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type ProgramMaxOrderByAggregateInput = {
    id?: SortOrder
    shop?: SortOrder
    type?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProgramMinOrderByAggregateInput = {
    id?: SortOrder
    shop?: SortOrder
    type?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProgramSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type DecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[]
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[]
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type PointTransactionListRelationFilter = {
    every?: PointTransactionWhereInput
    some?: PointTransactionWhereInput
    none?: PointTransactionWhereInput
  }

  export type PointTransactionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CustomerCountOrderByAggregateInput = {
    id?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    email?: SortOrder
    shop?: SortOrder
    points?: SortOrder
    lifetimePoints?: SortOrder
    tier?: SortOrder
    joinedAt?: SortOrder
    updatedAt?: SortOrder
    ordersCount?: SortOrder
    totalSpent?: SortOrder
    birthday?: SortOrder
  }

  export type CustomerAvgOrderByAggregateInput = {
    points?: SortOrder
    lifetimePoints?: SortOrder
    ordersCount?: SortOrder
    totalSpent?: SortOrder
  }

  export type CustomerMaxOrderByAggregateInput = {
    id?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    email?: SortOrder
    shop?: SortOrder
    points?: SortOrder
    lifetimePoints?: SortOrder
    tier?: SortOrder
    joinedAt?: SortOrder
    updatedAt?: SortOrder
    ordersCount?: SortOrder
    totalSpent?: SortOrder
    birthday?: SortOrder
  }

  export type CustomerMinOrderByAggregateInput = {
    id?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    email?: SortOrder
    shop?: SortOrder
    points?: SortOrder
    lifetimePoints?: SortOrder
    tier?: SortOrder
    joinedAt?: SortOrder
    updatedAt?: SortOrder
    ordersCount?: SortOrder
    totalSpent?: SortOrder
    birthday?: SortOrder
  }

  export type CustomerSumOrderByAggregateInput = {
    points?: SortOrder
    lifetimePoints?: SortOrder
    ordersCount?: SortOrder
    totalSpent?: SortOrder
  }

  export type DecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[]
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[]
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type CustomerScalarRelationFilter = {
    is?: CustomerWhereInput
    isNot?: CustomerWhereInput
  }

  export type PointTransactionCountOrderByAggregateInput = {
    id?: SortOrder
    customerId?: SortOrder
    shop?: SortOrder
    amount?: SortOrder
    type?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    expiresAt?: SortOrder
  }

  export type PointTransactionAvgOrderByAggregateInput = {
    id?: SortOrder
    amount?: SortOrder
  }

  export type PointTransactionMaxOrderByAggregateInput = {
    id?: SortOrder
    customerId?: SortOrder
    shop?: SortOrder
    amount?: SortOrder
    type?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    expiresAt?: SortOrder
  }

  export type PointTransactionMinOrderByAggregateInput = {
    id?: SortOrder
    customerId?: SortOrder
    shop?: SortOrder
    amount?: SortOrder
    type?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    expiresAt?: SortOrder
  }

  export type PointTransactionSumOrderByAggregateInput = {
    id?: SortOrder
    amount?: SortOrder
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type ProgramSettingCountOrderByAggregateInput = {
    id?: SortOrder
    shop?: SortOrder
    pointsName?: SortOrder
    discountCodePrefix?: SortOrder
    pointExpiry?: SortOrder
    pointExpiryMonths?: SortOrder
    excludeShipping?: SortOrder
    excludeTaxes?: SortOrder
    deductPoints?: SortOrder
    excludedTags?: SortOrder
    maxPointsPerCustomer?: SortOrder
    waysToEarn?: SortOrder
    waysToRedeem?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProgramSettingAvgOrderByAggregateInput = {
    id?: SortOrder
    pointExpiryMonths?: SortOrder
    maxPointsPerCustomer?: SortOrder
  }

  export type ProgramSettingMaxOrderByAggregateInput = {
    id?: SortOrder
    shop?: SortOrder
    pointsName?: SortOrder
    discountCodePrefix?: SortOrder
    pointExpiry?: SortOrder
    pointExpiryMonths?: SortOrder
    excludeShipping?: SortOrder
    excludeTaxes?: SortOrder
    deductPoints?: SortOrder
    excludedTags?: SortOrder
    maxPointsPerCustomer?: SortOrder
    waysToEarn?: SortOrder
    waysToRedeem?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProgramSettingMinOrderByAggregateInput = {
    id?: SortOrder
    shop?: SortOrder
    pointsName?: SortOrder
    discountCodePrefix?: SortOrder
    pointExpiry?: SortOrder
    pointExpiryMonths?: SortOrder
    excludeShipping?: SortOrder
    excludeTaxes?: SortOrder
    deductPoints?: SortOrder
    excludedTags?: SortOrder
    maxPointsPerCustomer?: SortOrder
    waysToEarn?: SortOrder
    waysToRedeem?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ProgramSettingSumOrderByAggregateInput = {
    id?: SortOrder
    pointExpiryMonths?: SortOrder
    maxPointsPerCustomer?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type VipBenefitListRelationFilter = {
    every?: VipBenefitWhereInput
    some?: VipBenefitWhereInput
    none?: VipBenefitWhereInput
  }

  export type VipBenefitOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type VipTierShopNameCompoundUniqueInput = {
    shop: string
    name: string
  }

  export type VipTierCountOrderByAggregateInput = {
    id?: SortOrder
    shop?: SortOrder
    name?: SortOrder
    description?: SortOrder
    entryPoints?: SortOrder
    icon?: SortOrder
    defaultIcon?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type VipTierAvgOrderByAggregateInput = {
    entryPoints?: SortOrder
  }

  export type VipTierMaxOrderByAggregateInput = {
    id?: SortOrder
    shop?: SortOrder
    name?: SortOrder
    description?: SortOrder
    entryPoints?: SortOrder
    icon?: SortOrder
    defaultIcon?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type VipTierMinOrderByAggregateInput = {
    id?: SortOrder
    shop?: SortOrder
    name?: SortOrder
    description?: SortOrder
    entryPoints?: SortOrder
    icon?: SortOrder
    defaultIcon?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type VipTierSumOrderByAggregateInput = {
    entryPoints?: SortOrder
  }

  export type VipTierScalarRelationFilter = {
    is?: VipTierWhereInput
    isNot?: VipTierWhereInput
  }

  export type VipBenefitCountOrderByAggregateInput = {
    id?: SortOrder
    tierId?: SortOrder
    type?: SortOrder
    value?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type VipBenefitMaxOrderByAggregateInput = {
    id?: SortOrder
    tierId?: SortOrder
    type?: SortOrder
    value?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type VipBenefitMinOrderByAggregateInput = {
    id?: SortOrder
    tierId?: SortOrder
    type?: SortOrder
    value?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ReferralSettingCountOrderByAggregateInput = {
    id?: SortOrder
    shop?: SortOrder
    status?: SortOrder
    friendReward?: SortOrder
    referrerReward?: SortOrder
    accountStatus?: SortOrder
    shareFacebook?: SortOrder
    shareTwitter?: SortOrder
    shareEmail?: SortOrder
    emailSubject?: SortOrder
    shareMessage?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ReferralSettingAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type ReferralSettingMaxOrderByAggregateInput = {
    id?: SortOrder
    shop?: SortOrder
    status?: SortOrder
    friendReward?: SortOrder
    referrerReward?: SortOrder
    accountStatus?: SortOrder
    shareFacebook?: SortOrder
    shareTwitter?: SortOrder
    shareEmail?: SortOrder
    emailSubject?: SortOrder
    shareMessage?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ReferralSettingMinOrderByAggregateInput = {
    id?: SortOrder
    shop?: SortOrder
    status?: SortOrder
    friendReward?: SortOrder
    referrerReward?: SortOrder
    accountStatus?: SortOrder
    shareFacebook?: SortOrder
    shareTwitter?: SortOrder
    shareEmail?: SortOrder
    emailSubject?: SortOrder
    shareMessage?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ReferralSettingSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type TranslationShopLocaleKeyCompoundUniqueInput = {
    shop: string
    locale: string
    key: string
  }

  export type TranslationCountOrderByAggregateInput = {
    id?: SortOrder
    shop?: SortOrder
    locale?: SortOrder
    key?: SortOrder
    value?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TranslationAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type TranslationMaxOrderByAggregateInput = {
    id?: SortOrder
    shop?: SortOrder
    locale?: SortOrder
    key?: SortOrder
    value?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TranslationMinOrderByAggregateInput = {
    id?: SortOrder
    shop?: SortOrder
    locale?: SortOrder
    key?: SortOrder
    value?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TranslationSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type CartLoyaltyCountOrderByAggregateInput = {
    id?: SortOrder
    shop?: SortOrder
    storefrontToken?: SortOrder
    enabled?: SortOrder
    earnRate?: SortOrder
    minOrderAmount?: SortOrder
    maxEarnPoints?: SortOrder
    redeemRate?: SortOrder
    minRedeemPoints?: SortOrder
    maxRedeemPoints?: SortOrder
    showInCart?: SortOrder
    showInDrawer?: SortOrder
    position?: SortOrder
    primaryColor?: SortOrder
    secondaryColor?: SortOrder
    borderRadius?: SortOrder
    customCss?: SortOrder
    autoApply?: SortOrder
    showIcon?: SortOrder
    iconStyle?: SortOrder
    earnMessage?: SortOrder
    redeemMessage?: SortOrder
    successMessage?: SortOrder
    excludeProducts?: SortOrder
    excludeCollections?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CartLoyaltyAvgOrderByAggregateInput = {
    earnRate?: SortOrder
    minOrderAmount?: SortOrder
    maxEarnPoints?: SortOrder
    redeemRate?: SortOrder
    minRedeemPoints?: SortOrder
    maxRedeemPoints?: SortOrder
    borderRadius?: SortOrder
  }

  export type CartLoyaltyMaxOrderByAggregateInput = {
    id?: SortOrder
    shop?: SortOrder
    storefrontToken?: SortOrder
    enabled?: SortOrder
    earnRate?: SortOrder
    minOrderAmount?: SortOrder
    maxEarnPoints?: SortOrder
    redeemRate?: SortOrder
    minRedeemPoints?: SortOrder
    maxRedeemPoints?: SortOrder
    showInCart?: SortOrder
    showInDrawer?: SortOrder
    position?: SortOrder
    primaryColor?: SortOrder
    secondaryColor?: SortOrder
    borderRadius?: SortOrder
    customCss?: SortOrder
    autoApply?: SortOrder
    showIcon?: SortOrder
    iconStyle?: SortOrder
    earnMessage?: SortOrder
    redeemMessage?: SortOrder
    successMessage?: SortOrder
    excludeProducts?: SortOrder
    excludeCollections?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CartLoyaltyMinOrderByAggregateInput = {
    id?: SortOrder
    shop?: SortOrder
    storefrontToken?: SortOrder
    enabled?: SortOrder
    earnRate?: SortOrder
    minOrderAmount?: SortOrder
    maxEarnPoints?: SortOrder
    redeemRate?: SortOrder
    minRedeemPoints?: SortOrder
    maxRedeemPoints?: SortOrder
    showInCart?: SortOrder
    showInDrawer?: SortOrder
    position?: SortOrder
    primaryColor?: SortOrder
    secondaryColor?: SortOrder
    borderRadius?: SortOrder
    customCss?: SortOrder
    autoApply?: SortOrder
    showIcon?: SortOrder
    iconStyle?: SortOrder
    earnMessage?: SortOrder
    redeemMessage?: SortOrder
    successMessage?: SortOrder
    excludeProducts?: SortOrder
    excludeCollections?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CartLoyaltySumOrderByAggregateInput = {
    earnRate?: SortOrder
    minOrderAmount?: SortOrder
    maxEarnPoints?: SortOrder
    redeemRate?: SortOrder
    minRedeemPoints?: SortOrder
    maxRedeemPoints?: SortOrder
    borderRadius?: SortOrder
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type NullableBigIntFieldUpdateOperationsInput = {
    set?: bigint | number | null
    increment?: bigint | number
    decrement?: bigint | number
    multiply?: bigint | number
    divide?: bigint | number
  }

  export type NullableBoolFieldUpdateOperationsInput = {
    set?: boolean | null
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type PointTransactionCreateNestedManyWithoutCustomerInput = {
    create?: XOR<PointTransactionCreateWithoutCustomerInput, PointTransactionUncheckedCreateWithoutCustomerInput> | PointTransactionCreateWithoutCustomerInput[] | PointTransactionUncheckedCreateWithoutCustomerInput[]
    connectOrCreate?: PointTransactionCreateOrConnectWithoutCustomerInput | PointTransactionCreateOrConnectWithoutCustomerInput[]
    createMany?: PointTransactionCreateManyCustomerInputEnvelope
    connect?: PointTransactionWhereUniqueInput | PointTransactionWhereUniqueInput[]
  }

  export type PointTransactionUncheckedCreateNestedManyWithoutCustomerInput = {
    create?: XOR<PointTransactionCreateWithoutCustomerInput, PointTransactionUncheckedCreateWithoutCustomerInput> | PointTransactionCreateWithoutCustomerInput[] | PointTransactionUncheckedCreateWithoutCustomerInput[]
    connectOrCreate?: PointTransactionCreateOrConnectWithoutCustomerInput | PointTransactionCreateOrConnectWithoutCustomerInput[]
    createMany?: PointTransactionCreateManyCustomerInputEnvelope
    connect?: PointTransactionWhereUniqueInput | PointTransactionWhereUniqueInput[]
  }

  export type DecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type PointTransactionUpdateManyWithoutCustomerNestedInput = {
    create?: XOR<PointTransactionCreateWithoutCustomerInput, PointTransactionUncheckedCreateWithoutCustomerInput> | PointTransactionCreateWithoutCustomerInput[] | PointTransactionUncheckedCreateWithoutCustomerInput[]
    connectOrCreate?: PointTransactionCreateOrConnectWithoutCustomerInput | PointTransactionCreateOrConnectWithoutCustomerInput[]
    upsert?: PointTransactionUpsertWithWhereUniqueWithoutCustomerInput | PointTransactionUpsertWithWhereUniqueWithoutCustomerInput[]
    createMany?: PointTransactionCreateManyCustomerInputEnvelope
    set?: PointTransactionWhereUniqueInput | PointTransactionWhereUniqueInput[]
    disconnect?: PointTransactionWhereUniqueInput | PointTransactionWhereUniqueInput[]
    delete?: PointTransactionWhereUniqueInput | PointTransactionWhereUniqueInput[]
    connect?: PointTransactionWhereUniqueInput | PointTransactionWhereUniqueInput[]
    update?: PointTransactionUpdateWithWhereUniqueWithoutCustomerInput | PointTransactionUpdateWithWhereUniqueWithoutCustomerInput[]
    updateMany?: PointTransactionUpdateManyWithWhereWithoutCustomerInput | PointTransactionUpdateManyWithWhereWithoutCustomerInput[]
    deleteMany?: PointTransactionScalarWhereInput | PointTransactionScalarWhereInput[]
  }

  export type PointTransactionUncheckedUpdateManyWithoutCustomerNestedInput = {
    create?: XOR<PointTransactionCreateWithoutCustomerInput, PointTransactionUncheckedCreateWithoutCustomerInput> | PointTransactionCreateWithoutCustomerInput[] | PointTransactionUncheckedCreateWithoutCustomerInput[]
    connectOrCreate?: PointTransactionCreateOrConnectWithoutCustomerInput | PointTransactionCreateOrConnectWithoutCustomerInput[]
    upsert?: PointTransactionUpsertWithWhereUniqueWithoutCustomerInput | PointTransactionUpsertWithWhereUniqueWithoutCustomerInput[]
    createMany?: PointTransactionCreateManyCustomerInputEnvelope
    set?: PointTransactionWhereUniqueInput | PointTransactionWhereUniqueInput[]
    disconnect?: PointTransactionWhereUniqueInput | PointTransactionWhereUniqueInput[]
    delete?: PointTransactionWhereUniqueInput | PointTransactionWhereUniqueInput[]
    connect?: PointTransactionWhereUniqueInput | PointTransactionWhereUniqueInput[]
    update?: PointTransactionUpdateWithWhereUniqueWithoutCustomerInput | PointTransactionUpdateWithWhereUniqueWithoutCustomerInput[]
    updateMany?: PointTransactionUpdateManyWithWhereWithoutCustomerInput | PointTransactionUpdateManyWithWhereWithoutCustomerInput[]
    deleteMany?: PointTransactionScalarWhereInput | PointTransactionScalarWhereInput[]
  }

  export type CustomerCreateNestedOneWithoutTransactionsInput = {
    create?: XOR<CustomerCreateWithoutTransactionsInput, CustomerUncheckedCreateWithoutTransactionsInput>
    connectOrCreate?: CustomerCreateOrConnectWithoutTransactionsInput
    connect?: CustomerWhereUniqueInput
  }

  export type CustomerUpdateOneRequiredWithoutTransactionsNestedInput = {
    create?: XOR<CustomerCreateWithoutTransactionsInput, CustomerUncheckedCreateWithoutTransactionsInput>
    connectOrCreate?: CustomerCreateOrConnectWithoutTransactionsInput
    upsert?: CustomerUpsertWithoutTransactionsInput
    connect?: CustomerWhereUniqueInput
    update?: XOR<XOR<CustomerUpdateToOneWithWhereWithoutTransactionsInput, CustomerUpdateWithoutTransactionsInput>, CustomerUncheckedUpdateWithoutTransactionsInput>
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type VipBenefitCreateNestedManyWithoutTierInput = {
    create?: XOR<VipBenefitCreateWithoutTierInput, VipBenefitUncheckedCreateWithoutTierInput> | VipBenefitCreateWithoutTierInput[] | VipBenefitUncheckedCreateWithoutTierInput[]
    connectOrCreate?: VipBenefitCreateOrConnectWithoutTierInput | VipBenefitCreateOrConnectWithoutTierInput[]
    createMany?: VipBenefitCreateManyTierInputEnvelope
    connect?: VipBenefitWhereUniqueInput | VipBenefitWhereUniqueInput[]
  }

  export type VipBenefitUncheckedCreateNestedManyWithoutTierInput = {
    create?: XOR<VipBenefitCreateWithoutTierInput, VipBenefitUncheckedCreateWithoutTierInput> | VipBenefitCreateWithoutTierInput[] | VipBenefitUncheckedCreateWithoutTierInput[]
    connectOrCreate?: VipBenefitCreateOrConnectWithoutTierInput | VipBenefitCreateOrConnectWithoutTierInput[]
    createMany?: VipBenefitCreateManyTierInputEnvelope
    connect?: VipBenefitWhereUniqueInput | VipBenefitWhereUniqueInput[]
  }

  export type VipBenefitUpdateManyWithoutTierNestedInput = {
    create?: XOR<VipBenefitCreateWithoutTierInput, VipBenefitUncheckedCreateWithoutTierInput> | VipBenefitCreateWithoutTierInput[] | VipBenefitUncheckedCreateWithoutTierInput[]
    connectOrCreate?: VipBenefitCreateOrConnectWithoutTierInput | VipBenefitCreateOrConnectWithoutTierInput[]
    upsert?: VipBenefitUpsertWithWhereUniqueWithoutTierInput | VipBenefitUpsertWithWhereUniqueWithoutTierInput[]
    createMany?: VipBenefitCreateManyTierInputEnvelope
    set?: VipBenefitWhereUniqueInput | VipBenefitWhereUniqueInput[]
    disconnect?: VipBenefitWhereUniqueInput | VipBenefitWhereUniqueInput[]
    delete?: VipBenefitWhereUniqueInput | VipBenefitWhereUniqueInput[]
    connect?: VipBenefitWhereUniqueInput | VipBenefitWhereUniqueInput[]
    update?: VipBenefitUpdateWithWhereUniqueWithoutTierInput | VipBenefitUpdateWithWhereUniqueWithoutTierInput[]
    updateMany?: VipBenefitUpdateManyWithWhereWithoutTierInput | VipBenefitUpdateManyWithWhereWithoutTierInput[]
    deleteMany?: VipBenefitScalarWhereInput | VipBenefitScalarWhereInput[]
  }

  export type VipBenefitUncheckedUpdateManyWithoutTierNestedInput = {
    create?: XOR<VipBenefitCreateWithoutTierInput, VipBenefitUncheckedCreateWithoutTierInput> | VipBenefitCreateWithoutTierInput[] | VipBenefitUncheckedCreateWithoutTierInput[]
    connectOrCreate?: VipBenefitCreateOrConnectWithoutTierInput | VipBenefitCreateOrConnectWithoutTierInput[]
    upsert?: VipBenefitUpsertWithWhereUniqueWithoutTierInput | VipBenefitUpsertWithWhereUniqueWithoutTierInput[]
    createMany?: VipBenefitCreateManyTierInputEnvelope
    set?: VipBenefitWhereUniqueInput | VipBenefitWhereUniqueInput[]
    disconnect?: VipBenefitWhereUniqueInput | VipBenefitWhereUniqueInput[]
    delete?: VipBenefitWhereUniqueInput | VipBenefitWhereUniqueInput[]
    connect?: VipBenefitWhereUniqueInput | VipBenefitWhereUniqueInput[]
    update?: VipBenefitUpdateWithWhereUniqueWithoutTierInput | VipBenefitUpdateWithWhereUniqueWithoutTierInput[]
    updateMany?: VipBenefitUpdateManyWithWhereWithoutTierInput | VipBenefitUpdateManyWithWhereWithoutTierInput[]
    deleteMany?: VipBenefitScalarWhereInput | VipBenefitScalarWhereInput[]
  }

  export type VipTierCreateNestedOneWithoutBenefitsInput = {
    create?: XOR<VipTierCreateWithoutBenefitsInput, VipTierUncheckedCreateWithoutBenefitsInput>
    connectOrCreate?: VipTierCreateOrConnectWithoutBenefitsInput
    connect?: VipTierWhereUniqueInput
  }

  export type VipTierUpdateOneRequiredWithoutBenefitsNestedInput = {
    create?: XOR<VipTierCreateWithoutBenefitsInput, VipTierUncheckedCreateWithoutBenefitsInput>
    connectOrCreate?: VipTierCreateOrConnectWithoutBenefitsInput
    upsert?: VipTierUpsertWithoutBenefitsInput
    connect?: VipTierWhereUniqueInput
    update?: XOR<XOR<VipTierUpdateToOneWithWhereWithoutBenefitsInput, VipTierUpdateWithoutBenefitsInput>, VipTierUncheckedUpdateWithoutBenefitsInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedBigIntNullableFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | null
    notIn?: bigint[] | number[] | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableFilter<$PrismaModel> | bigint | number | null
  }

  export type NestedBoolNullableFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableFilter<$PrismaModel> | boolean | null
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedBigIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | null
    notIn?: bigint[] | number[] | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableWithAggregatesFilter<$PrismaModel> | bigint | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedBigIntNullableFilter<$PrismaModel>
    _min?: NestedBigIntNullableFilter<$PrismaModel>
    _max?: NestedBigIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedBoolNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableWithAggregatesFilter<$PrismaModel> | boolean | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedBoolNullableFilter<$PrismaModel>
    _max?: NestedBoolNullableFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedDecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[]
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[]
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type NestedDecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[]
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[]
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type PointTransactionCreateWithoutCustomerInput = {
    shop: string
    amount: number
    type: string
    description?: string | null
    createdAt?: Date | string
    expiresAt?: Date | string | null
  }

  export type PointTransactionUncheckedCreateWithoutCustomerInput = {
    id?: number
    shop: string
    amount: number
    type: string
    description?: string | null
    createdAt?: Date | string
    expiresAt?: Date | string | null
  }

  export type PointTransactionCreateOrConnectWithoutCustomerInput = {
    where: PointTransactionWhereUniqueInput
    create: XOR<PointTransactionCreateWithoutCustomerInput, PointTransactionUncheckedCreateWithoutCustomerInput>
  }

  export type PointTransactionCreateManyCustomerInputEnvelope = {
    data: PointTransactionCreateManyCustomerInput | PointTransactionCreateManyCustomerInput[]
  }

  export type PointTransactionUpsertWithWhereUniqueWithoutCustomerInput = {
    where: PointTransactionWhereUniqueInput
    update: XOR<PointTransactionUpdateWithoutCustomerInput, PointTransactionUncheckedUpdateWithoutCustomerInput>
    create: XOR<PointTransactionCreateWithoutCustomerInput, PointTransactionUncheckedCreateWithoutCustomerInput>
  }

  export type PointTransactionUpdateWithWhereUniqueWithoutCustomerInput = {
    where: PointTransactionWhereUniqueInput
    data: XOR<PointTransactionUpdateWithoutCustomerInput, PointTransactionUncheckedUpdateWithoutCustomerInput>
  }

  export type PointTransactionUpdateManyWithWhereWithoutCustomerInput = {
    where: PointTransactionScalarWhereInput
    data: XOR<PointTransactionUpdateManyMutationInput, PointTransactionUncheckedUpdateManyWithoutCustomerInput>
  }

  export type PointTransactionScalarWhereInput = {
    AND?: PointTransactionScalarWhereInput | PointTransactionScalarWhereInput[]
    OR?: PointTransactionScalarWhereInput[]
    NOT?: PointTransactionScalarWhereInput | PointTransactionScalarWhereInput[]
    id?: IntFilter<"PointTransaction"> | number
    customerId?: StringFilter<"PointTransaction"> | string
    shop?: StringFilter<"PointTransaction"> | string
    amount?: IntFilter<"PointTransaction"> | number
    type?: StringFilter<"PointTransaction"> | string
    description?: StringNullableFilter<"PointTransaction"> | string | null
    createdAt?: DateTimeFilter<"PointTransaction"> | Date | string
    expiresAt?: DateTimeNullableFilter<"PointTransaction"> | Date | string | null
  }

  export type CustomerCreateWithoutTransactionsInput = {
    id: string
    firstName?: string | null
    lastName?: string | null
    email?: string | null
    shop: string
    points?: number
    lifetimePoints?: number
    tier?: string
    joinedAt?: Date | string
    updatedAt?: Date | string
    ordersCount?: number
    totalSpent?: Decimal | DecimalJsLike | number | string
    birthday?: string | null
  }

  export type CustomerUncheckedCreateWithoutTransactionsInput = {
    id: string
    firstName?: string | null
    lastName?: string | null
    email?: string | null
    shop: string
    points?: number
    lifetimePoints?: number
    tier?: string
    joinedAt?: Date | string
    updatedAt?: Date | string
    ordersCount?: number
    totalSpent?: Decimal | DecimalJsLike | number | string
    birthday?: string | null
  }

  export type CustomerCreateOrConnectWithoutTransactionsInput = {
    where: CustomerWhereUniqueInput
    create: XOR<CustomerCreateWithoutTransactionsInput, CustomerUncheckedCreateWithoutTransactionsInput>
  }

  export type CustomerUpsertWithoutTransactionsInput = {
    update: XOR<CustomerUpdateWithoutTransactionsInput, CustomerUncheckedUpdateWithoutTransactionsInput>
    create: XOR<CustomerCreateWithoutTransactionsInput, CustomerUncheckedCreateWithoutTransactionsInput>
    where?: CustomerWhereInput
  }

  export type CustomerUpdateToOneWithWhereWithoutTransactionsInput = {
    where?: CustomerWhereInput
    data: XOR<CustomerUpdateWithoutTransactionsInput, CustomerUncheckedUpdateWithoutTransactionsInput>
  }

  export type CustomerUpdateWithoutTransactionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    shop?: StringFieldUpdateOperationsInput | string
    points?: IntFieldUpdateOperationsInput | number
    lifetimePoints?: IntFieldUpdateOperationsInput | number
    tier?: StringFieldUpdateOperationsInput | string
    joinedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ordersCount?: IntFieldUpdateOperationsInput | number
    totalSpent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    birthday?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CustomerUncheckedUpdateWithoutTransactionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    shop?: StringFieldUpdateOperationsInput | string
    points?: IntFieldUpdateOperationsInput | number
    lifetimePoints?: IntFieldUpdateOperationsInput | number
    tier?: StringFieldUpdateOperationsInput | string
    joinedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    ordersCount?: IntFieldUpdateOperationsInput | number
    totalSpent?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    birthday?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type VipBenefitCreateWithoutTierInput = {
    id?: string
    type: string
    value?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type VipBenefitUncheckedCreateWithoutTierInput = {
    id?: string
    type: string
    value?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type VipBenefitCreateOrConnectWithoutTierInput = {
    where: VipBenefitWhereUniqueInput
    create: XOR<VipBenefitCreateWithoutTierInput, VipBenefitUncheckedCreateWithoutTierInput>
  }

  export type VipBenefitCreateManyTierInputEnvelope = {
    data: VipBenefitCreateManyTierInput | VipBenefitCreateManyTierInput[]
  }

  export type VipBenefitUpsertWithWhereUniqueWithoutTierInput = {
    where: VipBenefitWhereUniqueInput
    update: XOR<VipBenefitUpdateWithoutTierInput, VipBenefitUncheckedUpdateWithoutTierInput>
    create: XOR<VipBenefitCreateWithoutTierInput, VipBenefitUncheckedCreateWithoutTierInput>
  }

  export type VipBenefitUpdateWithWhereUniqueWithoutTierInput = {
    where: VipBenefitWhereUniqueInput
    data: XOR<VipBenefitUpdateWithoutTierInput, VipBenefitUncheckedUpdateWithoutTierInput>
  }

  export type VipBenefitUpdateManyWithWhereWithoutTierInput = {
    where: VipBenefitScalarWhereInput
    data: XOR<VipBenefitUpdateManyMutationInput, VipBenefitUncheckedUpdateManyWithoutTierInput>
  }

  export type VipBenefitScalarWhereInput = {
    AND?: VipBenefitScalarWhereInput | VipBenefitScalarWhereInput[]
    OR?: VipBenefitScalarWhereInput[]
    NOT?: VipBenefitScalarWhereInput | VipBenefitScalarWhereInput[]
    id?: StringFilter<"VipBenefit"> | string
    tierId?: StringFilter<"VipBenefit"> | string
    type?: StringFilter<"VipBenefit"> | string
    value?: StringNullableFilter<"VipBenefit"> | string | null
    createdAt?: DateTimeFilter<"VipBenefit"> | Date | string
    updatedAt?: DateTimeFilter<"VipBenefit"> | Date | string
  }

  export type VipTierCreateWithoutBenefitsInput = {
    id?: string
    shop: string
    name: string
    description?: string | null
    entryPoints: number
    icon?: string | null
    defaultIcon?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type VipTierUncheckedCreateWithoutBenefitsInput = {
    id?: string
    shop: string
    name: string
    description?: string | null
    entryPoints: number
    icon?: string | null
    defaultIcon?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type VipTierCreateOrConnectWithoutBenefitsInput = {
    where: VipTierWhereUniqueInput
    create: XOR<VipTierCreateWithoutBenefitsInput, VipTierUncheckedCreateWithoutBenefitsInput>
  }

  export type VipTierUpsertWithoutBenefitsInput = {
    update: XOR<VipTierUpdateWithoutBenefitsInput, VipTierUncheckedUpdateWithoutBenefitsInput>
    create: XOR<VipTierCreateWithoutBenefitsInput, VipTierUncheckedCreateWithoutBenefitsInput>
    where?: VipTierWhereInput
  }

  export type VipTierUpdateToOneWithWhereWithoutBenefitsInput = {
    where?: VipTierWhereInput
    data: XOR<VipTierUpdateWithoutBenefitsInput, VipTierUncheckedUpdateWithoutBenefitsInput>
  }

  export type VipTierUpdateWithoutBenefitsInput = {
    id?: StringFieldUpdateOperationsInput | string
    shop?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    entryPoints?: IntFieldUpdateOperationsInput | number
    icon?: NullableStringFieldUpdateOperationsInput | string | null
    defaultIcon?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VipTierUncheckedUpdateWithoutBenefitsInput = {
    id?: StringFieldUpdateOperationsInput | string
    shop?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    entryPoints?: IntFieldUpdateOperationsInput | number
    icon?: NullableStringFieldUpdateOperationsInput | string | null
    defaultIcon?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PointTransactionCreateManyCustomerInput = {
    id?: number
    shop: string
    amount: number
    type: string
    description?: string | null
    createdAt?: Date | string
    expiresAt?: Date | string | null
  }

  export type PointTransactionUpdateWithoutCustomerInput = {
    shop?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type PointTransactionUncheckedUpdateWithoutCustomerInput = {
    id?: IntFieldUpdateOperationsInput | number
    shop?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type PointTransactionUncheckedUpdateManyWithoutCustomerInput = {
    id?: IntFieldUpdateOperationsInput | number
    shop?: StringFieldUpdateOperationsInput | string
    amount?: IntFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type VipBenefitCreateManyTierInput = {
    id?: string
    type: string
    value?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type VipBenefitUpdateWithoutTierInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    value?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VipBenefitUncheckedUpdateWithoutTierInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    value?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VipBenefitUncheckedUpdateManyWithoutTierInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    value?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}